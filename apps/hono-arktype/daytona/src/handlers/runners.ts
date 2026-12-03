import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRunnerSchema, RunnerHealthcheckSchema } from '../components'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    sValidator('query', type({ 'regionId?': 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', CreateRunnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/by-sandbox/:sandboxId',
    sValidator('param', type({ sandboxId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/by-snapshot-ref', sValidator('query', type({ ref: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/runners/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/:id/full', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/runners/:id/scheduling',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/draining',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runners/healthcheck', sValidator('json', RunnerHealthcheckSchema), (c) => { throw new Error('Not implemented') })
