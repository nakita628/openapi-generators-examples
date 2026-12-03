import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateDockerRegistrySchema, UpdateDockerRegistrySchema } from '../components'

export const dockerRegistryHandler = new Hono()
  .get(
    '/docker-registry',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docker-registry',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', CreateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/registry-push-access',
    tbValidator('query', Type.Object({ regionId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker-registry/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docker-registry/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/docker-registry/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', UpdateDockerRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
