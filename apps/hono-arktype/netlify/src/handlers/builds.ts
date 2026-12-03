import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const buildsHandler = new Hono()
  .get('/builds/:build_id', sValidator('param', type({ build_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/builds/:build_id/log', sValidator('param', type({ build_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/builds/:build_id/start',
    sValidator('param', type({ build_id: 'string' })),
    sValidator(
      'query',
      type({ 'buildbot_version?': 'string', 'build_version?': 'string', 'task_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
