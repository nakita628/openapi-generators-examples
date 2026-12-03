import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TaskRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/status/cluster', (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tasks',
    sValidator('query', type({ 'run?': "'now' | 'inspect'" })),
    sValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tasks/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/tasks/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
