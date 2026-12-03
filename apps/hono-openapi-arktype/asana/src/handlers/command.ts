import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  CommandCodingAgentCompactSchema,
  CommandCodingAgentSessionResponseSchema,
  CommandCodingAgentSessionCreateRequestSchema,
  CommandLabelCompactSchema,
  CommandLabelCreateRequestSchema,
  CommandReleaseCompactSchema,
  CommandReleaseResponseSchema,
  CommandReleaseCreateRequestSchema,
  CommandReleaseUpdateRequestSchema,
  CommandReleaseTicketsRequestSchema,
  CommandReleaseTeamspacesRequestSchema,
  CommandTeamspaceCompactSchema,
  CommandTeamspaceResponseSchema,
  CommandTeamspaceCreateRequestSchema,
  CommandTeamspaceUpdateRequestSchema,
  CommandTicketCompactSchema,
  CommandTicketResponseSchema,
  CommandTicketCreateRequestSchema,
  CommandTicketLabelsRequestSchema,
  CommandTicketUpdateRequestSchema,
  CommandTodoCreateRequestSchema,
  CommandTodoUpdateRequestSchema,
  CommandTodoResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const commandHandler = new Hono()
  .post(
    '/command/coding_agent_sessions',
    describeRoute({
      summary: 'Start a coding agent session',
      description:
        "<b>Required scope: </b><code>command_coding_agent_sessions:write</code>\n\nStarts a coding agent session on a ticket or to-do, as delegating to a coding agent in Asana does. Requires permission to comment on the target and to use the coding agent. The target must be in a Command teamspace, and the user must have connected their account and set up the coding agent's settings in that teamspace; otherwise the request fails with `403` and the error `coding_agent_not_ready`. A ticket and its to-dos can have at most 10 sessions in status `launching` or `active` at once; starting another fails with `403` and the error `too_many_running_coding_agent_sessions`. The session is returned with status `launching`; problems found while launching show up later as status `failed` with a `fail_reason`.",
      tags: ['Command Coding Agent Sessions'],
      operationId: 'createCommandCodingAgentSession',
      responses: {
        '201': {
          description: 'Successfully started the coding agent session.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandCodingAgentSessionResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agent_sessions:write'] }],
    }),
    validator(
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
    validator('json', type({ 'data?': CommandCodingAgentSessionCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agent_sessions/:session_gid',
    describeRoute({
      summary: 'Get a coding agent session',
      description:
        "<b>Required scope: </b><code>command_coding_agent_sessions:read</code>\n\nReturns the full record for a single coding agent session. Its status moves from `launching` to `active`, then to `completed` or `failed`. The gid of anything that isn't a coding agent session on a ticket or to-do returns 404.",
      tags: ['Command Coding Agent Sessions'],
      operationId: 'getCommandCodingAgentSession',
      responses: {
        '200': {
          description: 'Successfully retrieved the coding agent session.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandCodingAgentSessionResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agent_sessions:read'] }],
    }),
    validator('param', type({ session_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Get coding agents in a workspace',
      description:
        '<b>Required scope: </b><code>command_coding_agents:read</code>\n\nReturns compact records for the coding agents turned on in a workspace.',
      tags: ['Command Coding Agent Sessions'],
      operationId: 'getCommandCodingAgents',
      responses: {
        '200': {
          description: 'Successfully retrieved the coding agents.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(CommandCodingAgentCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agents:read'] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create a label',
      description:
        "<b>Required scope: </b><code>command_labels:write</code>\n\nAdds a label to a teamspace's labels, after its existing labels. The user needs edit access to the teamspace's Labels field. The gid of a project that isn't a teamspace returns 404. Returns the full record of the new label.",
      tags: ['Command Labels'],
      operationId: 'createCommandLabel',
      responses: {
        '201': {
          description: 'Successfully created the label.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CommandLabelCompactSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_labels:write'] }],
    }),
    validator(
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
    validator('json', type({ 'data?': CommandLabelCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/labels/:label_gid',
    describeRoute({
      summary: 'Delete a label',
      description:
        "<b>Required scope: </b><code>command_labels:delete</code>\n\nRemoves a label from a teamspace's labels. Tickets that have the label stop showing it. The user needs edit access to the teamspace's Labels field. A gid that isn't one of the teamspace's labels returns 404. Returns an empty data record.",
      tags: ['Command Labels'],
      operationId: 'deleteCommandLabel',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_labels:delete'] }],
      responses: {
        '200': {
          description: 'Successfully deleted the label.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ label_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Get releases in a workspace',
      description:
        '<b>Required scope: </b><code>command_releases:read</code>\n\nReturns compact records for the Command releases in a workspace that the user can see. Pass `teamspace` to only return releases linked to that teamspace, and `name` to only return releases whose name contains that text.',
      tags: ['Command Releases'],
      operationId: 'getCommandReleases',
      responses: {
        '200': {
          description: 'Successfully retrieved the releases.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(CommandReleaseCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:read'] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create a release',
      description:
        '<b>Required scope: </b><code>command_releases:write</code>\n\nCreates a Command release the way the web app does and links it to the teamspaces sent. New releases are visible to their members only. Returns the full record of the new release.',
      tags: ['Command Releases'],
      operationId: 'createCommandRelease',
      responses: {
        '201': {
          description: 'Successfully created the release.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator(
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
    validator('json', type({ 'data?': CommandReleaseCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid',
    describeRoute({
      summary: 'Get a release',
      description:
        "<b>Required scope: </b><code>command_releases:read</code>\n\nReturns the full record for a single Command release. The gid of a project that isn't a release returns 404.",
      tags: ['Command Releases'],
      operationId: 'getCommandRelease',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested release.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:read'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Update a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a project that isn't a release returns 404. Returns the full record of the updated release.",
      tags: ['Command Releases'],
      operationId: 'updateCommandRelease',
      responses: {
        '200': {
          description: 'Successfully updated the release.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandReleaseUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/releases/:release_gid',
    describeRoute({
      summary: 'Delete a release',
      description:
        "<b>Required scope: </b><code>command_releases:delete</code>\n\nMoves the release to the trash, where it can be restored, as deleting a project does. Allowed for release admins and organization admins. The gid of a project that isn't a release returns 404. Returns an empty data record.",
      tags: ['Command Releases'],
      operationId: 'deleteCommandRelease',
      responses: {
        '200': {
          description: 'Successfully deleted the release.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:delete'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Get tickets in a release',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a release, including tickets without a teamspace. The gid of a project that isn't a release returns 404.",
      tags: ['Command Releases'],
      operationId: 'getCommandReleaseTickets',
      responses: {
        '200': {
          description: 'Successfully retrieved the tickets in the release.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(CommandTicketCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Add tickets to a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nAdds tickets to the release. Adding a ticket links the release to the ticket's teamspace if it isn't linked yet. Tickets already in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'addCommandReleaseTickets',
      responses: {
        '200': {
          description: 'Successfully added the tickets to the release.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandReleaseTicketsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/remove',
    describeRoute({
      summary: 'Remove tickets from a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nRemoves tickets from the release. The tickets stay in their teamspaces. A ticket without a teamspace can't be removed from its last release. Tickets that aren't in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'removeCommandReleaseTickets',
      responses: {
        '200': {
          description: 'Successfully removed the tickets from the release.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandReleaseTicketsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/add',
    describeRoute({
      summary: 'Link a release to teamspaces',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nLinks the release to teamspaces. Linking needs admin access to the release and edit access to each teamspace. Members of a linked teamspace get access to the release. Teamspaces already linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'addCommandReleaseTeamspaces',
      responses: {
        '200': {
          description: 'Successfully linked the release to the teamspaces.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandReleaseTeamspacesRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/remove',
    describeRoute({
      summary: 'Unlink a release from teamspaces',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nUnlinks the release from teamspaces. Unlinking needs edit access to the release and to each teamspace. It also removes that teamspace's tickets from the release; the tickets stay in their teamspace. Teamspaces that aren't linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'removeCommandReleaseTeamspaces',
      responses: {
        '200': {
          description: 'Successfully unlinked the release from the teamspaces.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandReleaseResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', type({ release_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandReleaseTeamspacesRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces',
    describeRoute({
      summary: 'Get teamspaces in a workspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns compact records for the Command teamspaces in a workspace that you can see. Trashed teamspaces aren't included. Use `is_archived` to filter by archived state; when omitted, both archived and non-archived teamspaces are returned.",
      tags: ['Command Teamspaces'],
      operationId: 'getCommandTeamspaces',
      responses: {
        '200': {
          description: 'Successfully retrieved the teamspaces.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(CommandTeamspaceCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:read'] }],
    }),
    validator(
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
    describeRoute({
      summary: 'Create a teamspace',
      description:
        '<b>Required scope: </b><code>command_teamspaces:write</code>\n\nCreates a Command teamspace and sets it up the way the web app does: its board view, the Command fields (ticket type, work stage, releases, ticket ID and predicted dates) and the Insights dashboard. The Insights dashboard can finish setting up shortly after the response. Returns the full record of the new teamspace.',
      tags: ['Command Teamspaces'],
      operationId: 'createCommandTeamspace',
      responses: {
        '201': {
          description: 'Successfully created the teamspace.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTeamspaceResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:write'] }],
    }),
    validator(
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
    validator('json', type({ 'data?': CommandTeamspaceCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid',
    describeRoute({
      summary: 'Get a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns the full record for a single Command teamspace. The gid of a project that isn't a teamspace returns 404.",
      tags: ['Command Teamspaces'],
      operationId: 'getCommandTeamspace',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested teamspace.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTeamspaceResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:read'] }],
    }),
    validator('param', type({ teamspace_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Update a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:write</code>\n\nUpdates the fields sent; fields left out keep their values. Needs edit access to the teamspace, and the cycle fields need permission to change the teamspace's settings. The gid of a project that isn't a teamspace returns 404. Returns the full record of the updated teamspace.",
      tags: ['Command Teamspaces'],
      operationId: 'updateCommandTeamspace',
      responses: {
        '200': {
          description: 'Successfully updated the teamspace.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTeamspaceResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:write'] }],
    }),
    validator('param', type({ teamspace_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandTeamspaceUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/teamspaces/:teamspace_gid',
    describeRoute({
      summary: 'Delete a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:delete</code>\n\nMoves the teamspace to the trash, where it can be restored, as deleting a project does. Allowed for teamspace admins with full Command access and for organization admins. The gid of a project that isn't a teamspace returns 404. Returns an empty data record.",
      tags: ['Command Teamspaces'],
      operationId: 'deleteCommandTeamspace',
      responses: {
        '200': {
          description: 'Successfully deleted the teamspace.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:delete'] }],
    }),
    validator('param', type({ teamspace_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Get tickets in a teamspace',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a teamspace. Filters combine with AND. With filters, a page can hold fewer than `limit` tickets, or none, while `next_page` is still set, so keep following `next_page` until it's `null`. The gid of a project that isn't a teamspace returns 404.",
      tags: ['Command Teamspaces'],
      operationId: 'getCommandTeamspaceTickets',
      responses: {
        '200': {
          description: 'Successfully retrieved the tickets in the teamspace.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(CommandTicketCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', type({ teamspace_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Create a ticket',
      description:
        '<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a ticket that is fully set up when the response returns. Send `teamspace`, `releases` or both. Returns the full record of the new ticket.',
      tags: ['Command Tickets'],
      operationId: 'createCommandTicket',
      responses: {
        '201': {
          description: 'Successfully created the ticket.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTicketResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator(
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
    validator('json', type({ 'data?': CommandTicketCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/tickets/:ticket_gid',
    describeRoute({
      summary: 'Get a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command ticket. The gid of a task that isn't a ticket returns 404.",
      tags: ['Command Tickets'],
      operationId: 'getCommandTicket',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested ticket.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTicketResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', type({ ticket_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Update a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a ticket returns 404. Returns the full record of the updated ticket.",
      tags: ['Command Tickets'],
      operationId: 'updateCommandTicket',
      responses: {
        '200': {
          description: 'Successfully updated the ticket.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTicketResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', type({ ticket_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandTicketUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/tickets/:ticket_gid',
    describeRoute({
      summary: 'Delete a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the ticket to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a ticket returns 404. Returns an empty data record.",
      tags: ['Command Tickets'],
      operationId: 'deleteCommandTicket',
      responses: {
        '200': {
          description: 'Successfully deleted the ticket.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:delete'] }],
    }),
    validator('param', type({ ticket_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Add labels to a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nAdds labels from the ticket's teamspace to the ticket. Labels already on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
      tags: ['Command Tickets'],
      operationId: 'addCommandTicketLabels',
      responses: {
        '200': {
          description: 'Successfully added the labels to the ticket.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTicketResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', type({ ticket_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandTicketLabelsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/remove',
    describeRoute({
      summary: 'Remove labels from a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nRemoves labels from the ticket. Labels that aren't on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
      tags: ['Command Tickets'],
      operationId: 'removeCommandTicketLabels',
      responses: {
        '200': {
          description: 'Successfully removed the labels from the ticket.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': CommandTicketResponseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', type({ ticket_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandTicketLabelsRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/todos/:todo_gid',
    describeRoute({
      summary: 'Get a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command to-do. The gid of a task that isn't a to-do returns 404.",
      tags: ['Command To-dos'],
      operationId: 'getCommandTodo',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested to-do.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CommandTodoResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', type({ todo_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Update a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a to-do returns 404. Returns the full record of the updated to-do.",
      tags: ['Command To-dos'],
      operationId: 'updateCommandTodo',
      responses: {
        '200': {
          description: 'Successfully updated the to-do.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CommandTodoResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', type({ todo_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandTodoUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/todos/:todo_gid',
    describeRoute({
      summary: 'Delete a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the to-do to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a to-do returns 404. Returns an empty data record.",
      tags: ['Command To-dos'],
      operationId: 'deleteCommandTodo',
      responses: {
        '200': {
          description: 'Successfully deleted the to-do.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:delete'] }],
    }),
    validator('param', type({ todo_gid: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Create a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a to-do on the ticket. Without `insert_before` or `insert_after`, the to-do goes at the end of the ticket's to-dos. A ticket can have at most 45 to-dos. Returns the full record of the new to-do.",
      tags: ['Command To-dos'],
      operationId: 'createCommandTodo',
      responses: {
        '201': {
          description: 'Successfully created the to-do.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CommandTodoResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', type({ ticket_gid: 'string' })),
    validator(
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
    validator('json', type({ 'data?': CommandTodoCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
