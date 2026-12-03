import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateDockerRegistrySchema, UpdateDockerRegistrySchema } from '../components'

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docker-registry',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', CreateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/registry-push-access',
    sValidator('query', v.partial(v.object({ regionId: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docker-registry/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/docker-registry/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', UpdateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
