import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/organizations/:organizationId/app-portal-access',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/organizations/:organizationId/initialization-status',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/initialize',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/refresh-endpoints',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
