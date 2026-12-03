import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  sValidator('param', z.object({ project_membership_gid: z.string() })),
  sValidator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'access_level',
              'member',
              'member.name',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'project',
              'project.name',
              'project.resource_subtype',
              'user',
              'user.name',
              'write_access',
            ]),
          ),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
