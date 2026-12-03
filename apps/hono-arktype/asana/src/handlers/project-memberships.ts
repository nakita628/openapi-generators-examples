import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  sValidator('param', type({ project_membership_gid: 'string' })),
  sValidator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'access_level' | 'member' | 'member.name' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'project' | 'project.name' | 'project.resource_subtype' | 'user' | 'user.name' | 'write_access'",
        ).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
