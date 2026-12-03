import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportedInstanceGroupSchema } from '../components'

export const groupsHandler = new Hono()
  .get('/groups/list', (c) => { throw new Error('Not implemented') })
  .get('/groups/list_with_workspaces', (c) => { throw new Error('Not implemented') })
  .get('/groups/get/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/create',
    sValidator(
      'json',
      type({
        name: 'string',
        'summary?': 'string',
        'external_id?': type('string').describe(
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/update/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        new_summary: 'string',
        'instance_role?': type('string | null').describe(
          "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
        ),
        'external_id?': type('string').describe(
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/delete/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/adduser/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/removeuser/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/export', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/overwrite',
    sValidator('json', type(ExportedInstanceGroupSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
