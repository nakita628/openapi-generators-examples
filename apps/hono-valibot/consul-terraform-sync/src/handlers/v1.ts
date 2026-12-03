import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TaskRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/status/cluster', (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tasks',
    sValidator('query', v.partial(v.object({ run: v.picklist(['now', 'inspect']) }))),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tasks/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tasks/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
