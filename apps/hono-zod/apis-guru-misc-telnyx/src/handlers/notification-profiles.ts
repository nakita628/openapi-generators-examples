import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationProfileSchema } from '../components'

export const notificationProfilesHandler = new Hono()
  .get(
    '/notification_profiles',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_profiles', sValidator('json', NotificationProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/notification_profiles/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/notification_profiles/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/notification_profiles/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', NotificationProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
