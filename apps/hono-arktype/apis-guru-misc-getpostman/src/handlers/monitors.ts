import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const monitorsHandler = new Hono()
  .get('/monitors', (c) => { throw new Error('Not implemented') })
  .post(
    '/monitors',
    sValidator(
      'json',
      type({
        'monitor?': type({
          'collection?': 'string',
          'environment?': 'string',
          'name?': 'string',
          'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/monitors/:monitor_uid', sValidator('param', type({ monitor_uid: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/monitors/:monitor_uid',
    sValidator('param', type({ monitor_uid: 'string' })),
    sValidator(
      'json',
      type({
        'monitor?': type({
          'name?': 'string',
          'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/monitors/:monitor_uid', sValidator('param', type({ monitor_uid: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/monitors/:monitor_uid/run',
    sValidator('param', type({ monitor_uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
