import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const seriesHandler = new Hono()
  .get(
    '/series',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        end: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
          ),
        ),
        'match[]': Type.Array(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series',
    tbValidator(
      'form',
      Type.Object(
        {
          start: Type.Optional(
            Type.String({
              description: 'Form field: The start time of the query.',
              examples: ['2023-07-21T20:00:00.000Z'],
            }),
          ),
          end: Type.Optional(
            Type.String({
              description: 'Form field: The end time of the query.',
              examples: ['2023-07-21T21:00:00.000Z'],
            }),
          ),
          'match[]': Type.Array(Type.String(), {
            description: 'Form field: Series selector argument that selects the series to return.',
            examples: [['{job="prometheus"}']],
          }),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        },
        { additionalProperties: false, description: 'POST request body for series query.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
