import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  ExternalBehavioralEventPropertyCreateSchema,
  ExternalBehavioralEventPropertyDefinitionPatchSchema,
  ExternalBehavioralEventTypeDefinitionEggSchema,
  ExternalBehavioralEventTypeDefinitionPatchSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/2026-09/event-definitions',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        includeProperties: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
        searchString: Type.Optional(Type.String({ examples: [null] })),
        sortOrder: Type.Optional(Type.String({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions',
    tbValidator('json', ExternalBehavioralEventTypeDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/2026-09/event-definitions/:eventName',
    tbValidator('param', Type.Object({ eventName: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName',
    tbValidator('param', Type.Object({ eventName: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName',
    tbValidator('param', Type.Object({ eventName: Type.String({ examples: [null] }) })),
    tbValidator('json', ExternalBehavioralEventTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions/:eventName/property',
    tbValidator('param', Type.Object({ eventName: Type.String({ examples: [null] }) })),
    tbValidator('json', ExternalBehavioralEventPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    tbValidator(
      'param',
      Type.Object({
        eventName: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    tbValidator(
      'param',
      Type.Object({
        eventName: Type.String({ examples: [null] }),
        propertyName: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', ExternalBehavioralEventPropertyDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    tbValidator('json', BatchedBehavioralEventHttpCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
