import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SpecialEventFieldsSchema, SpecialEventSchema } from '../components'

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    sValidator(
      'query',
      z.object({
        startDate: z.iso
          .date()
          .meta({ examples: ['2023-02-23'] })
          .exactOptional(),
        endDate: z.iso
          .date()
          .meta({ examples: ['2023-04-18'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(30),
          )
          .default(10)
          .meta({ examples: [15] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/special-events', sValidator('json', SpecialEventSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/special-events/:eventId',
    sValidator(
      'param',
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/special-events/:eventId',
    sValidator(
      'param',
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/special-events/:eventId',
    sValidator(
      'param',
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    ),
    sValidator('json', SpecialEventFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
