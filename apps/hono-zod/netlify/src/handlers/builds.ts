import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const buildsHandler = new Hono()
  .get('/builds/:build_id', sValidator('param', z.object({ build_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/builds/:build_id/log', sValidator('param', z.object({ build_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/builds/:build_id/start',
    sValidator('param', z.object({ build_id: z.string() })),
    sValidator(
      'query',
      z.object({
        buildbot_version: z.string().exactOptional(),
        build_version: z.string().exactOptional(),
        task_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
