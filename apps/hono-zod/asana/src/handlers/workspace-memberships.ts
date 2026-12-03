import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workspaceMembershipsHandler = new Hono().get(
  '/workspace_memberships/:workspace_membership_gid',
  sValidator('param', z.object({ workspace_membership_gid: z.string() })),
  sValidator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'created_at',
              'is_active',
              'is_admin',
              'is_guest',
              'is_view_only',
              'user',
              'user.name',
              'user_task_list',
              'user_task_list.name',
              'user_task_list.owner',
              'user_task_list.workspace',
              'vacation_dates',
              'vacation_dates.end_on',
              'vacation_dates.start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
