import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExportedInstanceGroupSchema } from '../components'

export const groupsHandler = new Hono()
  .get('/groups/list', (c) => { throw new Error('Not implemented') })
  .get('/groups/list_with_workspaces', (c) => { throw new Error('Not implemented') })
  .get('/groups/get/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/create',
    sValidator(
      'json',
      z.object({
        name: z.string(),
        summary: z.string().exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/update/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        new_summary: z.string(),
        instance_role: z
          .string()
          .nullable()
          .meta({
            description:
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/delete/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/adduser/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/removeuser/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/export', (c) => { throw new Error('Not implemented') })
  .post('/groups/overwrite', sValidator('json', z.array(ExportedInstanceGroupSchema)), (c) => { throw new Error('Not implemented') })
