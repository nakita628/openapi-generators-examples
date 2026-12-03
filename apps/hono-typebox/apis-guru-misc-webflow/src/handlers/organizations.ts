import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchOrganizationIdSchema, PostOrganizationsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostOrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/organizations', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchOrganizationIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
