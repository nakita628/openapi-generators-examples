import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eventsHandler = new Hono()
  .get(
    '/events/event-occurrences/2026-09',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        before: Type.Optional(Type.String({ examples: [null] })),
        eventType: Type.Optional(Type.String({ examples: [null] })),
        id: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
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
        objectId: Type.Optional(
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
        'objectProperty.{propname}': Type.Optional(Type.Object({}, { examples: [null] })),
        objectType: Type.Optional(Type.String({ examples: [null] })),
        occurredAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        occurredBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        'property.{propname}': Type.Optional(Type.Object({}, { examples: [null] })),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/event-occurrences/2026-09/event-types', (c) => { throw new Error('Not implemented') })
