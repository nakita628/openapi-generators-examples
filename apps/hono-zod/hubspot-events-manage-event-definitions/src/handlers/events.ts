import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        includeProperties: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        searchString: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions',
    sValidator('json', ExternalBehavioralEventTypeDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/2026-09/event-definitions/:eventName',
    sValidator('param', z.object({ eventName: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName',
    sValidator('param', z.object({ eventName: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName',
    sValidator('param', z.object({ eventName: z.string().meta({ examples: [null] }) })),
    sValidator('json', ExternalBehavioralEventTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/event-definitions/:eventName/property',
    sValidator('param', z.object({ eventName: z.string().meta({ examples: [null] }) })),
    sValidator('json', ExternalBehavioralEventPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    sValidator(
      'param',
      z.object({
        eventName: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    sValidator(
      'param',
      z.object({
        eventName: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', ExternalBehavioralEventPropertyDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/2026-09/send/batch',
    sValidator('json', BatchedBehavioralEventHttpCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
