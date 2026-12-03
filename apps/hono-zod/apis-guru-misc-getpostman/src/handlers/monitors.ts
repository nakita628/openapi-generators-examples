import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const monitorsHandler = new Hono()
  .get('/monitors', (c) => { throw new Error('Not implemented') })
  .post(
    '/monitors',
    sValidator(
      'json',
      z.object({
        monitor: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['This is a Monitor Name'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['0 0 * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['Asia/Kolkata'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:monitor_uid',
    sValidator('param', z.object({ monitor_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/monitors/:monitor_uid',
    sValidator('param', z.object({ monitor_uid: z.string() })),
    sValidator(
      'json',
      z.object({
        monitor: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Updated Monitor Name'] })
              .exactOptional(),
            schedule: z
              .object({
                cron: z
                  .string()
                  .meta({ examples: ['*/5 * * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['America/Chicago'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:monitor_uid',
    sValidator('param', z.object({ monitor_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:monitor_uid/run',
    sValidator('param', z.object({ monitor_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
