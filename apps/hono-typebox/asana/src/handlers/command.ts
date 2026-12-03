import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('coding_agent'),
              Type.Literal('coding_agent.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('external_url'),
              Type.Literal('fail_reason'),
              Type.Literal('status'),
              Type.Literal('target'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(CommandCodingAgentSessionCreateRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agent_sessions/:session_gid',
    tbValidator('param', Type.Object({ session_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('coding_agent'),
              Type.Literal('coding_agent.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('external_url'),
              Type.Literal('fail_reason'),
              Type.Literal('status'),
              Type.Literal('target'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agents',
    tbValidator(
      'query',
      Type.Object({
        workspace: Type.String(),
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('uri'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/labels',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(Type.Union([Type.Literal('color'), Type.Literal('name')])),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandLabelCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/labels/:label_gid',
    tbValidator('param', Type.Object({ label_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamspace: Type.String(),
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        workspace: Type.String(),
        teamspace: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('path'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('uri'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandReleaseCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/releases/:release_gid',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandReleaseUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/releases/:release_gid',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid/tickets',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        completed_since: Type.Optional(Type.String()),
        modified_since: Type.Optional(Type.String({ format: 'date-time' })),
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('uri'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/add',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandReleaseTicketsRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/remove',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandReleaseTicketsRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/add',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(CommandReleaseTeamspacesRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/remove',
    tbValidator('param', Type.Object({ release_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('due_on'),
              Type.Literal('forecast'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('start_on'),
              Type.Literal('status'),
              Type.Literal('teamspaces'),
              Type.Literal('teamspaces.is_archived'),
              Type.Literal('teamspaces.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(CommandReleaseTeamspacesRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        workspace: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        is_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('current_cycle'),
              Type.Literal('current_cycle.end_on'),
              Type.Literal('current_cycle.start_on'),
              Type.Literal('cycle_length_weeks'),
              Type.Literal('cycle_start_on'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_archived'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('path'),
              Type.Literal('permalink_url'),
              Type.Literal('ticket_prefix'),
              Type.Literal('uri'),
              Type.Literal('work_stages'),
              Type.Literal('work_stages.category'),
              Type.Literal('work_stages.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/teamspaces',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('current_cycle'),
              Type.Literal('current_cycle.end_on'),
              Type.Literal('current_cycle.start_on'),
              Type.Literal('cycle_length_weeks'),
              Type.Literal('cycle_start_on'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_archived'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('ticket_prefix'),
              Type.Literal('work_stages'),
              Type.Literal('work_stages.category'),
              Type.Literal('work_stages.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTeamspaceCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid',
    tbValidator('param', Type.Object({ teamspace_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('current_cycle'),
              Type.Literal('current_cycle.end_on'),
              Type.Literal('current_cycle.start_on'),
              Type.Literal('cycle_length_weeks'),
              Type.Literal('cycle_start_on'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_archived'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('ticket_prefix'),
              Type.Literal('work_stages'),
              Type.Literal('work_stages.category'),
              Type.Literal('work_stages.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/teamspaces/:teamspace_gid',
    tbValidator('param', Type.Object({ teamspace_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('current_cycle'),
              Type.Literal('current_cycle.end_on'),
              Type.Literal('current_cycle.start_on'),
              Type.Literal('cycle_length_weeks'),
              Type.Literal('cycle_start_on'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_archived'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('owner.name'),
              Type.Literal('permalink_url'),
              Type.Literal('ticket_prefix'),
              Type.Literal('work_stages'),
              Type.Literal('work_stages.category'),
              Type.Literal('work_stages.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTeamspaceUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/teamspaces/:teamspace_gid',
    tbValidator('param', Type.Object({ teamspace_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid/tickets',
    tbValidator('param', Type.Object({ teamspace_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        completed_since: Type.Optional(Type.String()),
        modified_since: Type.Optional(Type.String({ format: 'date-time' })),
        type: Type.Optional(
          Type.Union([Type.Literal('feature'), Type.Literal('bug'), Type.Literal('chore')]),
        ),
        work_stage: Type.Optional(Type.String()),
        labels: Type.Optional(Type.String()),
        assignee: Type.Optional(Type.String()),
        releases: Type.Optional(Type.String()),
        is_completed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('uri'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTicketCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/tickets/:ticket_gid',
    tbValidator('param', Type.Object({ ticket_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/tickets/:ticket_gid',
    tbValidator('param', Type.Object({ ticket_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTicketUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/tickets/:ticket_gid',
    tbValidator('param', Type.Object({ ticket_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/add',
    tbValidator('param', Type.Object({ ticket_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTicketLabelsRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/remove',
    tbValidator('param', Type.Object({ ticket_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('code_changes'),
              Type.Literal('code_changes.author'),
              Type.Literal('code_changes.author.username'),
              Type.Literal('code_changes.coding_agent_session'),
              Type.Literal('code_changes.coding_agent_session.status'),
              Type.Literal('code_changes.created_at'),
              Type.Literal('code_changes.merged_at'),
              Type.Literal('code_changes.number'),
              Type.Literal('code_changes.provider'),
              Type.Literal('code_changes.repository'),
              Type.Literal('code_changes.repository.name'),
              Type.Literal('code_changes.repository.url'),
              Type.Literal('code_changes.state'),
              Type.Literal('code_changes.title'),
              Type.Literal('code_changes.url'),
              Type.Literal('coding_agent_sessions'),
              Type.Literal('coding_agent_sessions.status'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('dependencies'),
              Type.Literal('dependents'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('is_completed'),
              Type.Literal('labels'),
              Type.Literal('labels.color'),
              Type.Literal('labels.name'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permalink_url'),
              Type.Literal('predicted_completion_on'),
              Type.Literal('predicted_start_on'),
              Type.Literal('releases'),
              Type.Literal('releases.name'),
              Type.Literal('short_id'),
              Type.Literal('size'),
              Type.Literal('teamspace'),
              Type.Literal('teamspace.is_archived'),
              Type.Literal('teamspace.name'),
              Type.Literal('todos'),
              Type.Literal('todos.name'),
              Type.Literal('type'),
              Type.Literal('work_stage'),
              Type.Literal('work_stage.category'),
              Type.Literal('work_stage.name'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTicketLabelsRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/todos/:todo_gid',
    tbValidator('param', Type.Object({ todo_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('ticket'),
              Type.Literal('ticket.name'),
              Type.Literal('ticket.short_id'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/todos/:todo_gid',
    tbValidator('param', Type.Object({ todo_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('ticket'),
              Type.Literal('ticket.name'),
              Type.Literal('ticket.short_id'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTodoUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/todos/:todo_gid',
    tbValidator('param', Type.Object({ todo_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/todos',
    tbValidator('param', Type.Object({ ticket_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('completed_at'),
              Type.Literal('created_at'),
              Type.Literal('delegated_coding_agents'),
              Type.Literal('delegated_coding_agents.name'),
              Type.Literal('is_completed'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('ticket'),
              Type.Literal('ticket.name'),
              Type.Literal('ticket.short_id'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(CommandTodoCreateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
