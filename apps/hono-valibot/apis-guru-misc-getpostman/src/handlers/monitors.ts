import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const monitorsHandler = new Hono()
  .get('/monitors', (c) => { throw new Error('Not implemented') })
  .post(
    '/monitors',
    sValidator(
      'json',
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['This is a Monitor Name'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * *'] })),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Kolkata'] })),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:monitor_uid',
    sValidator('param', v.object({ monitor_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/monitors/:monitor_uid',
    sValidator('param', v.object({ monitor_uid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          monitor: v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
              schedule: v.partial(
                v.object({
                  cron: v.pipe(v.string(), v.metadata({ examples: ['*/5 * * * *'] })),
                  timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Chicago'] })),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:monitor_uid',
    sValidator('param', v.object({ monitor_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:monitor_uid/run',
    sValidator('param', v.object({ monitor_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
