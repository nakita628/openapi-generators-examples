import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ProjectRequestSchema,
  TagResponseSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceRemoveUserRequestSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_gid',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: WorkspaceCompactSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/addUser',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: WorkspaceAddUserRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/audit_log_events',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        event_type: z.string().exactOptional(),
        actor_type: z
          .enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'])
          .exactOptional(),
        actor_gid: z.string().exactOptional(),
        resource_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/custom_fields',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/projects',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/projects',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: ProjectRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/removeUser',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: WorkspaceRemoveUserRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tags',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/tags',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: TagResponseSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tasks/search',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        resource_subtype: z
          .enum(['default_task', 'milestone'])
          .default('milestone')
          .exactOptional(),
        'assignee.any': z.string().exactOptional(),
        'assignee.not': z.string().exactOptional(),
        'portfolios.any': z.string().exactOptional(),
        'projects.any': z.string().exactOptional(),
        'projects.not': z.string().exactOptional(),
        'projects.all': z.string().exactOptional(),
        'sections.any': z.string().exactOptional(),
        'sections.not': z.string().exactOptional(),
        'sections.all': z.string().exactOptional(),
        'tags.any': z.string().exactOptional(),
        'tags.not': z.string().exactOptional(),
        'tags.all': z.string().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'followers.not': z.string().exactOptional(),
        'created_by.any': z.string().exactOptional(),
        'created_by.not': z.string().exactOptional(),
        'assigned_by.any': z.string().exactOptional(),
        'assigned_by.not': z.string().exactOptional(),
        'liked_by.not': z.string().exactOptional(),
        'commented_on_by.not': z.string().exactOptional(),
        'due_on.before': z.iso.date().exactOptional(),
        'due_on.after': z.iso.date().exactOptional(),
        due_on: z.iso.date().nullable().exactOptional(),
        'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'start_on.before': z.iso.date().exactOptional(),
        'start_on.after': z.iso.date().exactOptional(),
        start_on: z.iso.date().nullable().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_on.before': z.iso.date().exactOptional(),
        'completed_on.after': z.iso.date().exactOptional(),
        completed_on: z.iso.date().nullable().exactOptional(),
        'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_on.before': z.iso.date().exactOptional(),
        'modified_on.after': z.iso.date().exactOptional(),
        modified_on: z.iso.date().nullable().exactOptional(),
        'modified_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        is_blocking: z.stringbool().exactOptional(),
        is_blocked: z.stringbool().exactOptional(),
        has_attachment: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        is_subtask: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/teams',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/typeahead',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        resource_type: z
          .enum(['custom_field', 'project', 'project_template', 'portfolio', 'tag', 'task', 'user'])
          .default('user'),
        type: z
          .enum(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user'])
          .default('user')
          .exactOptional(),
        query: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/users',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/workspace_memberships',
    sValidator('param', z.object({ workspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
