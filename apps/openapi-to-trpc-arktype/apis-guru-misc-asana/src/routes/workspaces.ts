import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AsanaNamedResourceSchema,
  AuditLogEventSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  TagCompactSchema,
  TagResponseSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(WorkspaceCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGid: t.procedure
    .input(type({ workspace_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': WorkspaceResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceGid: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': WorkspaceCompactSchema,
      }),
    )
    .output(type({ 'data?': WorkspaceResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidAddUser: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': WorkspaceAddUserRequestSchema,
      }),
    )
    .output(type({ 'data?': UserBaseResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidAuditLogEvents: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event_type?': 'string',
        'actor_type?':
          "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator'",
        'actor_gid?': 'string',
        'resource_gid?': 'string',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(AuditLogEventSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidCustomFields: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(CustomFieldResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidProjects: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'archived?': 'boolean',
      }),
    )
    .output(type({ 'data?': type(ProjectCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidProjects: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidRemoveUser: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': WorkspaceRemoveUserRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTags: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(TagCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceGidTags: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': TagResponseSchema,
      }),
    )
    .output(type({ 'data?': TagResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTasksSearch: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'text?': 'string',
        'resource_subtype?': "'default_task' | 'milestone'",
        'assignee.any?': 'string',
        'assignee.not?': 'string',
        'portfolios.any?': 'string',
        'projects.any?': 'string',
        'projects.not?': 'string',
        'projects.all?': 'string',
        'sections.any?': 'string',
        'sections.not?': 'string',
        'sections.all?': 'string',
        'tags.any?': 'string',
        'tags.not?': 'string',
        'tags.all?': 'string',
        'teams.any?': 'string',
        'followers.not?': 'string',
        'created_by.any?': 'string',
        'created_by.not?': 'string',
        'assigned_by.any?': 'string',
        'assigned_by.not?': 'string',
        'liked_by.not?': 'string',
        'commented_on_by.not?': 'string',
        'due_on.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'due_on.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'due_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'due_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'due_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_on.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_on.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'created_on.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_on.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'created_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_on.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_on.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'completed_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'modified_on.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'modified_on.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'modified_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'modified_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'modified_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_blocking?': 'boolean',
        'is_blocked?': 'boolean',
        'has_attachment?': 'boolean',
        'completed?': 'boolean',
        'is_subtask?': 'boolean',
        'sort_by?': "'due_date' | 'created_at' | 'completed_at' | 'likes' | 'modified_at'",
        'sort_ascending?': 'boolean',
      }),
    )
    .output(type({ 'data?': type(TaskCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTeams: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(TeamCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidTypeahead: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        resource_type:
          "'custom_field' | 'project' | 'project_template' | 'portfolio' | 'tag' | 'task' | 'user'",
        'type?': "'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'",
        'query?': 'string',
        'count?': 'number.integer',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
      }),
    )
    .output(
      type({ 'data?': type(AsanaNamedResourceSchema).array() }).describe(
        'A generic list of objects, such as those returned by the typeahead search endpoint.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidUsers: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(UserCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceGidWorkspaceMemberships: t.procedure
    .input(
      type({
        workspace_gid: 'string',
        'user?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(WorkspaceMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
