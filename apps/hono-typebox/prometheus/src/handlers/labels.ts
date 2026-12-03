import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const labelsHandler = new Hono()
  .get(
    '/labels',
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
        'match[]': Type.Optional(Type.Array(Type.String())),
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
    '/labels',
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
          'match[]': Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Form field: Series selector argument that selects the series from which to read the label names.',
              examples: [['{job="prometheus"}']],
            }),
          ),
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
        { additionalProperties: false, description: 'POST request body for labels query.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
