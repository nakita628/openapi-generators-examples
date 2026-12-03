import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono()
  .get(
    '/events/event-occurrences/2026-09',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        eventType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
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
        objectId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        'objectProperty.{propname}': z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        objectType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        occurredAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        occurredBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        'property.{propname}': z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/event-occurrences/2026-09/event-types', (c) => { throw new Error('Not implemented') })
