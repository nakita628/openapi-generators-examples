import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const attemptsHandler = new Hono()
  .get(
    '/attempts',
    tbValidator(
      'query',
      Type.Object({
        event_id: Type.Optional(
          Type.Union(
            [
              Type.String({ maxLength: 255, description: 'Event ID' }),
              Type.Array(Type.String({ maxLength: 255, description: 'Event ID' })),
            ],
            { description: 'Event the attempt is associated with' },
          ),
        ),
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('created_at'),
              Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
            ],
            { description: 'Sort key(s)' },
          ),
        ),
        dir: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ],
            { description: 'Sort direction(s)' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The ID to provide in the query to get the next set of results',
          }),
        ),
        prev: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The ID to provide in the query to get the previous set of results',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attempts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Attempt ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
