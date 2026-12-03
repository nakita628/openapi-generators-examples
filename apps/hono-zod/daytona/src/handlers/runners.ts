import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateRunnerSchema, RunnerHealthcheckSchema } from '../components'

export const runnersHandler = new Hono()
  .get(
    '/runners',
    sValidator('query', z.object({ regionId: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runners',
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', CreateRunnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/by-sandbox/:sandboxId',
    sValidator('param', z.object({ sandboxId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/by-snapshot-ref', sValidator('query', z.object({ ref: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runners/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/runners/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runners/:id/full', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/runners/:id/scheduling',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/runners/:id/draining',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runners/healthcheck', sValidator('json', RunnerHealthcheckSchema), (c) => { throw new Error('Not implemented') })
