import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TaskRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/status/cluster', (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tasks',
    sValidator('query', z.object({ run: z.enum(['now', 'inspect']).exactOptional() })),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tasks/:name',
    sValidator('param', z.object({ name: z.string().meta({ examples: ['taskA'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tasks/:name',
    sValidator('param', z.object({ name: z.string().meta({ examples: ['taskA'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
