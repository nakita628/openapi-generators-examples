import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateRunnerSchema, RunnerHealthcheckSchema } from '../components'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    sValidator('query', v.partial(v.object({ regionId: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', CreateRunnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/by-sandbox/:sandboxId',
    sValidator('param', v.object({ sandboxId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/by-snapshot-ref', sValidator('query', v.object({ ref: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/runners/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/:id/full', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/runners/:id/scheduling',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/draining',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runners/healthcheck', sValidator('json', RunnerHealthcheckSchema), (c) => { throw new Error('Not implemented') })
