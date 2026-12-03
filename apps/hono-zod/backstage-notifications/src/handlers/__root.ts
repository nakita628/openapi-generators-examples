import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationSeveritySchema, NotificationSendOptionsSchema } from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        orderField: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'One or more "field,direction" pairs, given as a single string or an array of strings.',
          })
          .exactOptional(),
        topic: z.string().exactOptional(),
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/', sValidator('json', NotificationSendOptionsSchema), (c) => { throw new Error('Not implemented') })
