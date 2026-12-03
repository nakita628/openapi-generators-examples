import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const monitorsHandler = new Hono()
  .get('/monitors', (c) => { throw new Error('Not implemented') })
  .post(
    '/monitors',
    tbValidator(
      'json',
      Type.Object({
        monitor: Type.Optional(
          Type.Object({
            collection: Type.Optional(
              Type.String({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
            ),
            environment: Type.Optional(
              Type.String({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] }),
            ),
            name: Type.Optional(Type.String({ examples: ['This is a Monitor Name'] })),
            schedule: Type.Optional(
              Type.Object({
                cron: Type.Optional(Type.String({ examples: ['0 0 * * *'] })),
                timezone: Type.Optional(Type.String({ examples: ['Asia/Kolkata'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:monitor_uid',
    tbValidator('param', Type.Object({ monitor_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/monitors/:monitor_uid',
    tbValidator('param', Type.Object({ monitor_uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        monitor: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Updated Monitor Name'] })),
            schedule: Type.Optional(
              Type.Object({
                cron: Type.Optional(Type.String({ examples: ['*/5 * * * *'] })),
                timezone: Type.Optional(Type.String({ examples: ['America/Chicago'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:monitor_uid',
    tbValidator('param', Type.Object({ monitor_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:monitor_uid/run',
    tbValidator('param', Type.Object({ monitor_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
