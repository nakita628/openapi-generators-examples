import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateDockerRegistrySchema, UpdateDockerRegistrySchema } from '../components'

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docker-registry',
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', CreateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/registry-push-access',
    sValidator('query', z.object({ regionId: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docker-registry/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/docker-registry/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', UpdateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
