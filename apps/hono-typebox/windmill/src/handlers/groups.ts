import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExportedInstanceGroupSchema } from '../components'

export const groupsHandler = new Hono()
  .get('/groups/list', (c) => { throw new Error('Not implemented') })
  .get('/groups/list_with_workspaces', (c) => { throw new Error('Not implemented') })
  .get('/groups/get/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/create',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        summary: Type.Optional(Type.String()),
        external_id: Type.Optional(
          Type.String({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/update/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        new_summary: Type.String(),
        instance_role: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
            }),
            Type.Null(),
          ]),
        ),
        external_id: Type.Optional(
          Type.String({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/delete/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/adduser/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/removeuser/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/export', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/overwrite',
    tbValidator('json', Type.Array(ExportedInstanceGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
