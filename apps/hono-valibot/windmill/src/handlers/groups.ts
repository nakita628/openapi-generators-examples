import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExportedInstanceGroupSchema } from '../components'

export const groupsHandler = new Hono()
  .get('/groups/list', (c) => { throw new Error('Not implemented') })
  .get('/groups/list_with_workspaces', (c) => { throw new Error('Not implemented') })
  .get('/groups/get/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/create',
    sValidator(
      'json',
      v.object({
        name: v.string(),
        summary: v.optional(v.string()),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/update/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        new_summary: v.string(),
        instance_role: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/delete/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/adduser/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/removeuser/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/export', (c) => { throw new Error('Not implemented') })
  .post('/groups/overwrite', sValidator('json', v.array(ExportedInstanceGroupSchema)), (c) => { throw new Error('Not implemented') })
