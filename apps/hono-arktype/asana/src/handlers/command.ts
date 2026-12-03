import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'coding_agent' | 'coding_agent.name' | 'created_at' | 'created_by' | 'created_by.name' | 'external_url' | 'fail_reason' | 'status' | 'target' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandCodingAgentSessionCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agent_sessions/:session_gid',
    sValidator('param', type({ session_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'coding_agent' | 'coding_agent.name' | 'created_at' | 'created_by' | 'created_by.name' | 'external_url' | 'fail_reason' | 'status' | 'target' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agents',
    sValidator(
      'query',
      type({
        workspace: 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'name' | 'offset' | 'path' | 'uri' | 'workspace' | 'workspace.name'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/labels',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'name'").array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandLabelCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/labels/:label_gid',
    sValidator('param', type({ label_gid: 'string' })),
    sValidator(
      'query',
      type({
        teamspace: 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        workspace: 'string',
        'teamspace?': 'string',
        'name?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandReleaseCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/releases/:release_gid',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandReleaseUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/releases/:release_gid',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid/tickets',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'completed_since?': 'string',
        'modified_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/add',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandReleaseTicketsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/remove',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandReleaseTicketsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/add',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandReleaseTeamspacesRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/remove',
    sValidator('param', type({ release_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandReleaseTeamspacesRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        workspace: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/teamspaces',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTeamspaceCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid',
    sValidator('param', type({ teamspace_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/teamspaces/:teamspace_gid',
    sValidator('param', type({ teamspace_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTeamspaceUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/teamspaces/:teamspace_gid',
    sValidator('param', type({ teamspace_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid/tickets',
    sValidator('param', type({ teamspace_gid: 'string' })),
    sValidator(
      'query',
      type({
        'completed_since?': 'string',
        'modified_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'type?': "'feature' | 'bug' | 'chore'",
        'work_stage?': 'string',
        'labels?': 'string',
        'assignee?': 'string',
        'releases?': 'string',
        'is_completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTicketCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/tickets/:ticket_gid',
    sValidator('param', type({ ticket_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/tickets/:ticket_gid',
    sValidator('param', type({ ticket_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTicketUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/tickets/:ticket_gid',
    sValidator('param', type({ ticket_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/add',
    sValidator('param', type({ ticket_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTicketLabelsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/remove',
    sValidator('param', type({ ticket_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTicketLabelsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/todos/:todo_gid',
    sValidator('param', type({ todo_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'completed_at' | 'created_at' | 'delegated_coding_agents' | 'delegated_coding_agents.name' | 'is_completed' | 'modified_at' | 'name' | 'ticket' | 'ticket.name' | 'ticket.short_id' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/todos/:todo_gid',
    sValidator('param', type({ todo_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'completed_at' | 'created_at' | 'delegated_coding_agents' | 'delegated_coding_agents.name' | 'is_completed' | 'modified_at' | 'name' | 'ticket' | 'ticket.name' | 'ticket.short_id' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTodoUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/todos/:todo_gid',
    sValidator('param', type({ todo_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/todos',
    sValidator('param', type({ ticket_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'completed_at' | 'created_at' | 'delegated_coding_agents' | 'delegated_coding_agents.name' | 'is_completed' | 'modified_at' | 'name' | 'ticket' | 'ticket.name' | 'ticket.short_id' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CommandTodoCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
