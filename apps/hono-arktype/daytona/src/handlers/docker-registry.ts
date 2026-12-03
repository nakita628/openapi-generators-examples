import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDockerRegistrySchema, UpdateDockerRegistrySchema } from '../components'

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docker-registry',
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', CreateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/registry-push-access',
    sValidator('query', type({ 'regionId?': 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docker-registry/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/docker-registry/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', UpdateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
