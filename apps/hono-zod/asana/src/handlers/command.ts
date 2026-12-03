import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommandCodingAgentSessionCreateRequestSchema,
  CommandLabelCreateRequestSchema,
  CommandReleaseCreateRequestSchema,
  CommandReleaseUpdateRequestSchema,
  CommandReleaseTicketsRequestSchema,
  CommandReleaseTeamspacesRequestSchema,
  CommandTeamspaceCreateRequestSchema,
  CommandTeamspaceUpdateRequestSchema,
  CommandTicketCreateRequestSchema,
  CommandTicketLabelsRequestSchema,
  CommandTicketUpdateRequestSchema,
  CommandTodoCreateRequestSchema,
  CommandTodoUpdateRequestSchema,
} from '../components'

export const commandHandler = new Hono()
  .post(
    '/command/coding_agent_sessions',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'coding_agent',
                'coding_agent.name',
                'created_at',
                'created_by',
                'created_by.name',
                'external_url',
                'fail_reason',
                'status',
                'target',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ data: CommandCodingAgentSessionCreateRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agent_sessions/:session_gid',
    sValidator('param', z.object({ session_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'coding_agent',
                'coding_agent.name',
                'created_at',
                'created_by',
                'created_by.name',
                'external_url',
                'fail_reason',
                'status',
                'target',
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
  .get(
    '/command/coding_agents',
    sValidator(
      'query',
      z.object({
        workspace: z.string(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/labels',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandLabelCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/labels/:label_gid',
    sValidator('param', z.object({ label_gid: z.string() })),
    sValidator(
      'query',
      z.object({ teamspace: z.string(), opt_pretty: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string(),
        teamspace: z.string().exactOptional(),
        name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'offset',
                'owner',
                'owner.name',
                'path',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'uri',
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
  .post(
    '/command/releases',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandReleaseCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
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
  .put(
    '/command/releases/:release_gid',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandReleaseUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/releases/:release_gid',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid/tickets',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        completed_since: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'offset',
                'path',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'uri',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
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
  .post(
    '/command/releases/:release_gid/tickets/add',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandReleaseTicketsRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/remove',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandReleaseTicketsRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/add',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandReleaseTeamspacesRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/remove',
    sValidator('param', z.object({ release_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'completed_at',
                'created_at',
                'description',
                'due_on',
                'forecast',
                'html_description',
                'is_completed',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'start_on',
                'status',
                'teamspaces',
                'teamspaces.is_archived',
                'teamspaces.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandReleaseTeamspacesRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        is_archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'current_cycle',
                'current_cycle.end_on',
                'current_cycle.start_on',
                'cycle_length_weeks',
                'cycle_start_on',
                'description',
                'html_description',
                'is_archived',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'offset',
                'owner',
                'owner.name',
                'path',
                'permalink_url',
                'ticket_prefix',
                'uri',
                'work_stages',
                'work_stages.category',
                'work_stages.name',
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
  .post(
    '/command/teamspaces',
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
                'current_cycle',
                'current_cycle.end_on',
                'current_cycle.start_on',
                'cycle_length_weeks',
                'cycle_start_on',
                'description',
                'html_description',
                'is_archived',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'ticket_prefix',
                'work_stages',
                'work_stages.category',
                'work_stages.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTeamspaceCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid',
    sValidator('param', z.object({ teamspace_gid: z.string() })),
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
                'current_cycle',
                'current_cycle.end_on',
                'current_cycle.start_on',
                'cycle_length_weeks',
                'cycle_start_on',
                'description',
                'html_description',
                'is_archived',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'ticket_prefix',
                'work_stages',
                'work_stages.category',
                'work_stages.name',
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
  .put(
    '/command/teamspaces/:teamspace_gid',
    sValidator('param', z.object({ teamspace_gid: z.string() })),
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
                'current_cycle',
                'current_cycle.end_on',
                'current_cycle.start_on',
                'cycle_length_weeks',
                'cycle_start_on',
                'description',
                'html_description',
                'is_archived',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'owner',
                'owner.name',
                'permalink_url',
                'ticket_prefix',
                'work_stages',
                'work_stages.category',
                'work_stages.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTeamspaceUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/teamspaces/:teamspace_gid',
    sValidator('param', z.object({ teamspace_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid/tickets',
    sValidator('param', z.object({ teamspace_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        completed_since: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        type: z.enum(['feature', 'bug', 'chore']).exactOptional(),
        work_stage: z.string().exactOptional(),
        labels: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        releases: z.string().exactOptional(),
        is_completed: z.stringbool().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'offset',
                'path',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'uri',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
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
  .post(
    '/command/tickets',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTicketCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/tickets/:ticket_gid',
    sValidator('param', z.object({ ticket_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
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
  .put(
    '/command/tickets/:ticket_gid',
    sValidator('param', z.object({ ticket_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTicketUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/tickets/:ticket_gid',
    sValidator('param', z.object({ ticket_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/add',
    sValidator('param', z.object({ ticket_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTicketLabelsRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/remove',
    sValidator('param', z.object({ ticket_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'code_changes',
                'code_changes.author',
                'code_changes.author.username',
                'code_changes.coding_agent_session',
                'code_changes.coding_agent_session.status',
                'code_changes.created_at',
                'code_changes.merged_at',
                'code_changes.number',
                'code_changes.provider',
                'code_changes.repository',
                'code_changes.repository.name',
                'code_changes.repository.url',
                'code_changes.state',
                'code_changes.title',
                'code_changes.url',
                'coding_agent_sessions',
                'coding_agent_sessions.status',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'dependencies',
                'dependents',
                'description',
                'html_description',
                'is_completed',
                'labels',
                'labels.color',
                'labels.name',
                'modified_at',
                'name',
                'permalink_url',
                'predicted_completion_on',
                'predicted_start_on',
                'releases',
                'releases.name',
                'short_id',
                'size',
                'teamspace',
                'teamspace.is_archived',
                'teamspace.name',
                'todos',
                'todos.name',
                'type',
                'work_stage',
                'work_stage.category',
                'work_stage.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTicketLabelsRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/todos/:todo_gid',
    sValidator('param', z.object({ todo_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'is_completed',
                'modified_at',
                'name',
                'ticket',
                'ticket.name',
                'ticket.short_id',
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
  .put(
    '/command/todos/:todo_gid',
    sValidator('param', z.object({ todo_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'is_completed',
                'modified_at',
                'name',
                'ticket',
                'ticket.name',
                'ticket.short_id',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTodoUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/todos/:todo_gid',
    sValidator('param', z.object({ todo_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/todos',
    sValidator('param', z.object({ ticket_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'completed_at',
                'created_at',
                'delegated_coding_agents',
                'delegated_coding_agents.name',
                'is_completed',
                'modified_at',
                'name',
                'ticket',
                'ticket.name',
                'ticket.short_id',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: CommandTodoCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
