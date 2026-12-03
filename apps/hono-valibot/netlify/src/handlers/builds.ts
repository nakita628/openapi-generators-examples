import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const buildsHandler = new Hono()
  .get('/builds/:build_id', sValidator('param', v.object({ build_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/builds/:build_id/log', sValidator('param', v.object({ build_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/builds/:build_id/start',
    sValidator('param', v.object({ build_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ buildbot_version: v.string(), build_version: v.string(), task_id: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
