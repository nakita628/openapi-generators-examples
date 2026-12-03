import { Elysia } from 'elysia'
import {
  CommandCodeChangeSchema,
  CommandCodingAgentCompactSchema,
  CommandCodingAgentSessionCompactSchema,
  CommandCodingAgentSessionCreateRequestSchema,
  CommandCodingAgentSessionResponseSchema,
  CommandLabelCompactSchema,
  CommandLabelCreateRequestSchema,
  CommandReleaseCompactSchema,
  CommandReleaseCreateRequestSchema,
  CommandReleaseResponseSchema,
  CommandReleaseTeamspacesRequestSchema,
  CommandReleaseTicketsRequestSchema,
  CommandReleaseUpdateRequestSchema,
  CommandTeamspaceCompactSchema,
  CommandTeamspaceCreateRequestSchema,
  CommandTeamspaceResponseSchema,
  CommandTeamspaceUpdateRequestSchema,
  CommandTicketCompactSchema,
  CommandTicketCreateRequestSchema,
  CommandTicketLabelsRequestSchema,
  CommandTicketResponseSchema,
  CommandTicketUpdateRequestSchema,
  CommandTodoCompactSchema,
  CommandTodoCreateRequestSchema,
  CommandTodoResponseSchema,
  CommandTodoUpdateRequestSchema,
  CommandWorkStageCompactSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TaskCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { CommandModel } from './model'

export const command = new Elysia()
  .model({
    CommandCodeChange: CommandCodeChangeSchema,
    CommandCodingAgentCompact: CommandCodingAgentCompactSchema,
    CommandCodingAgentSessionCompact: CommandCodingAgentSessionCompactSchema,
    CommandCodingAgentSessionCreateRequest: CommandCodingAgentSessionCreateRequestSchema,
    CommandCodingAgentSessionResponse: CommandCodingAgentSessionResponseSchema,
    CommandLabelCompact: CommandLabelCompactSchema,
    CommandLabelCreateRequest: CommandLabelCreateRequestSchema,
    CommandReleaseCompact: CommandReleaseCompactSchema,
    CommandReleaseCreateRequest: CommandReleaseCreateRequestSchema,
    CommandReleaseResponse: CommandReleaseResponseSchema,
    CommandReleaseTeamspacesRequest: CommandReleaseTeamspacesRequestSchema,
    CommandReleaseTicketsRequest: CommandReleaseTicketsRequestSchema,
    CommandReleaseUpdateRequest: CommandReleaseUpdateRequestSchema,
    CommandTeamspaceCompact: CommandTeamspaceCompactSchema,
    CommandTeamspaceCreateRequest: CommandTeamspaceCreateRequestSchema,
    CommandTeamspaceResponse: CommandTeamspaceResponseSchema,
    CommandTeamspaceUpdateRequest: CommandTeamspaceUpdateRequestSchema,
    CommandTicketCompact: CommandTicketCompactSchema,
    CommandTicketCreateRequest: CommandTicketCreateRequestSchema,
    CommandTicketLabelsRequest: CommandTicketLabelsRequestSchema,
    CommandTicketResponse: CommandTicketResponseSchema,
    CommandTicketUpdateRequest: CommandTicketUpdateRequestSchema,
    CommandTodoCompact: CommandTodoCompactSchema,
    CommandTodoCreateRequest: CommandTodoCreateRequestSchema,
    CommandTodoResponse: CommandTodoResponseSchema,
    CommandTodoUpdateRequest: CommandTodoUpdateRequestSchema,
    CommandWorkStageCompact: CommandWorkStageCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TaskCompact: TaskCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .post('/command/coding_agent_sessions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommandModel.createCommandCodingAgentSessionQuery,
    body: CommandModel.createCommandCodingAgentSessionBody,
    response: {
      201: CommandModel.createCommandCodingAgentSessionResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Coding Agent Sessions'],
      summary: 'Start a coding agent session',
      description:
        "<b>Required scope: </b><code>command_coding_agent_sessions:write</code>\n\nStarts a coding agent session on a ticket or to-do, as delegating to a coding agent in Asana does. Requires permission to comment on the target and to use the coding agent. The target must be in a Command teamspace, and the user must have connected their account and set up the coding agent's settings in that teamspace; otherwise the request fails with `403` and the error `coding_agent_not_ready`. A ticket and its to-dos can have at most 10 sessions in status `launching` or `active` at once; starting another fails with `403` and the error `too_many_running_coding_agent_sessions`. The session is returned with status `launching`; problems found while launching show up later as status `failed` with a `fail_reason`.",
      operationId: 'createCommandCodingAgentSession',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agent_sessions:write'] }],
    },
  })
  .get('/command/coding_agent_sessions/:session_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandCodingAgentSessionParams,
    query: CommandModel.getCommandCodingAgentSessionQuery,
    response: {
      200: CommandModel.getCommandCodingAgentSessionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Coding Agent Sessions'],
      summary: 'Get a coding agent session',
      description:
        "<b>Required scope: </b><code>command_coding_agent_sessions:read</code>\n\nReturns the full record for a single coding agent session. Its status moves from `launching` to `active`, then to `completed` or `failed`. The gid of anything that isn't a coding agent session on a ticket or to-do returns 404.",
      operationId: 'getCommandCodingAgentSession',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agent_sessions:read'] }],
    },
  })
  .get('/command/coding_agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommandModel.getCommandCodingAgentsQuery,
    response: {
      200: CommandModel.getCommandCodingAgentsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Coding Agent Sessions'],
      summary: 'Get coding agents in a workspace',
      description:
        '<b>Required scope: </b><code>command_coding_agents:read</code>\n\nReturns compact records for the coding agents turned on in a workspace.',
      operationId: 'getCommandCodingAgents',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agents:read'] }],
    },
  })
  .post('/command/labels', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommandModel.createCommandLabelQuery,
    body: CommandModel.createCommandLabelBody,
    response: {
      201: CommandModel.createCommandLabelResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Labels'],
      summary: 'Create a label',
      description:
        "<b>Required scope: </b><code>command_labels:write</code>\n\nAdds a label to a teamspace's labels, after its existing labels. The user needs edit access to the teamspace's Labels field. The gid of a project that isn't a teamspace returns 404. Returns the full record of the new label.",
      operationId: 'createCommandLabel',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_labels:write'] }],
    },
  })
  .delete('/command/labels/:label_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.deleteCommandLabelParams,
    query: CommandModel.deleteCommandLabelQuery,
    response: {
      200: CommandModel.deleteCommandLabelResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Labels'],
      summary: 'Delete a label',
      description:
        "<b>Required scope: </b><code>command_labels:delete</code>\n\nRemoves a label from a teamspace's labels. Tickets that have the label stop showing it. The user needs edit access to the teamspace's Labels field. A gid that isn't one of the teamspace's labels returns 404. Returns an empty data record.",
      operationId: 'deleteCommandLabel',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_labels:delete'] }],
    },
  })
  .get('/command/releases', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommandModel.getCommandReleasesQuery,
    response: {
      200: CommandModel.getCommandReleasesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Get releases in a workspace',
      description:
        '<b>Required scope: </b><code>command_releases:read</code>\n\nReturns compact records for the Command releases in a workspace that the user can see. Pass `teamspace` to only return releases linked to that teamspace, and `name` to only return releases whose name contains that text.',
      operationId: 'getCommandReleases',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:read'] }],
    },
  })
  .post('/command/releases', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommandModel.createCommandReleaseQuery,
    body: CommandModel.createCommandReleaseBody,
    response: {
      201: CommandModel.createCommandReleaseResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Create a release',
      description:
        '<b>Required scope: </b><code>command_releases:write</code>\n\nCreates a Command release the way the web app does and links it to the teamspaces sent. New releases are visible to their members only. Returns the full record of the new release.',
      operationId: 'createCommandRelease',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    },
  })
  .get('/command/releases/:release_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandReleaseParams,
    query: CommandModel.getCommandReleaseQuery,
    response: {
      200: CommandModel.getCommandReleaseResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Get a release',
      description:
        "<b>Required scope: </b><code>command_releases:read</code>\n\nReturns the full record for a single Command release. The gid of a project that isn't a release returns 404.",
      operationId: 'getCommandRelease',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:read'] }],
    },
  })
  .put('/command/releases/:release_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.updateCommandReleaseParams,
    query: CommandModel.updateCommandReleaseQuery,
    body: CommandModel.updateCommandReleaseBody,
    response: {
      200: CommandModel.updateCommandReleaseResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Update a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a project that isn't a release returns 404. Returns the full record of the updated release.",
      operationId: 'updateCommandRelease',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    },
  })
  .delete('/command/releases/:release_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.deleteCommandReleaseParams,
    query: CommandModel.deleteCommandReleaseQuery,
    response: {
      200: CommandModel.deleteCommandReleaseResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Delete a release',
      description:
        "<b>Required scope: </b><code>command_releases:delete</code>\n\nMoves the release to the trash, where it can be restored, as deleting a project does. Allowed for release admins and organization admins. The gid of a project that isn't a release returns 404. Returns an empty data record.",
      operationId: 'deleteCommandRelease',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:delete'] }],
    },
  })
  .get('/command/releases/:release_gid/tickets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandReleaseTicketsParams,
    query: CommandModel.getCommandReleaseTicketsQuery,
    response: {
      200: CommandModel.getCommandReleaseTicketsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Get tickets in a release',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a release, including tickets without a teamspace. The gid of a project that isn't a release returns 404.",
      operationId: 'getCommandReleaseTickets',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    },
  })
  .post('/command/releases/:release_gid/tickets/add', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.addCommandReleaseTicketsParams,
    query: CommandModel.addCommandReleaseTicketsQuery,
    body: CommandModel.addCommandReleaseTicketsBody,
    response: {
      200: CommandModel.addCommandReleaseTicketsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Add tickets to a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nAdds tickets to the release. Adding a ticket links the release to the ticket's teamspace if it isn't linked yet. Tickets already in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      operationId: 'addCommandReleaseTickets',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    },
  })
  .post('/command/releases/:release_gid/tickets/remove', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.removeCommandReleaseTicketsParams,
    query: CommandModel.removeCommandReleaseTicketsQuery,
    body: CommandModel.removeCommandReleaseTicketsBody,
    response: {
      200: CommandModel.removeCommandReleaseTicketsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Remove tickets from a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nRemoves tickets from the release. The tickets stay in their teamspaces. A ticket without a teamspace can't be removed from its last release. Tickets that aren't in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      operationId: 'removeCommandReleaseTickets',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    },
  })
  .post('/command/releases/:release_gid/teamspaces/add', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.addCommandReleaseTeamspacesParams,
    query: CommandModel.addCommandReleaseTeamspacesQuery,
    body: CommandModel.addCommandReleaseTeamspacesBody,
    response: {
      200: CommandModel.addCommandReleaseTeamspacesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Link a release to teamspaces',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nLinks the release to teamspaces. Linking needs admin access to the release and edit access to each teamspace. Members of a linked teamspace get access to the release. Teamspaces already linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      operationId: 'addCommandReleaseTeamspaces',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    },
  })
  .post('/command/releases/:release_gid/teamspaces/remove', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.removeCommandReleaseTeamspacesParams,
    query: CommandModel.removeCommandReleaseTeamspacesQuery,
    body: CommandModel.removeCommandReleaseTeamspacesBody,
    response: {
      200: CommandModel.removeCommandReleaseTeamspacesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Releases'],
      summary: 'Unlink a release from teamspaces',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nUnlinks the release from teamspaces. Unlinking needs edit access to the release and to each teamspace. It also removes that teamspace's tickets from the release; the tickets stay in their teamspace. Teamspaces that aren't linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      operationId: 'removeCommandReleaseTeamspaces',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    },
  })
  .get('/command/teamspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommandModel.getCommandTeamspacesQuery,
    response: {
      200: CommandModel.getCommandTeamspacesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Teamspaces'],
      summary: 'Get teamspaces in a workspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns compact records for the Command teamspaces in a workspace that you can see. Trashed teamspaces aren't included. Use `is_archived` to filter by archived state; when omitted, both archived and non-archived teamspaces are returned.",
      operationId: 'getCommandTeamspaces',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:read'] }],
    },
  })
  .post('/command/teamspaces', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommandModel.createCommandTeamspaceQuery,
    body: CommandModel.createCommandTeamspaceBody,
    response: {
      201: CommandModel.createCommandTeamspaceResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Teamspaces'],
      summary: 'Create a teamspace',
      description:
        '<b>Required scope: </b><code>command_teamspaces:write</code>\n\nCreates a Command teamspace and sets it up the way the web app does: its board view, the Command fields (ticket type, work stage, releases, ticket ID and predicted dates) and the Insights dashboard. The Insights dashboard can finish setting up shortly after the response. Returns the full record of the new teamspace.',
      operationId: 'createCommandTeamspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:write'] }],
    },
  })
  .get('/command/teamspaces/:teamspace_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandTeamspaceParams,
    query: CommandModel.getCommandTeamspaceQuery,
    response: {
      200: CommandModel.getCommandTeamspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Teamspaces'],
      summary: 'Get a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns the full record for a single Command teamspace. The gid of a project that isn't a teamspace returns 404.",
      operationId: 'getCommandTeamspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:read'] }],
    },
  })
  .put('/command/teamspaces/:teamspace_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.updateCommandTeamspaceParams,
    query: CommandModel.updateCommandTeamspaceQuery,
    body: CommandModel.updateCommandTeamspaceBody,
    response: {
      200: CommandModel.updateCommandTeamspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Teamspaces'],
      summary: 'Update a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:write</code>\n\nUpdates the fields sent; fields left out keep their values. Needs edit access to the teamspace, and the cycle fields need permission to change the teamspace's settings. The gid of a project that isn't a teamspace returns 404. Returns the full record of the updated teamspace.",
      operationId: 'updateCommandTeamspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:write'] }],
    },
  })
  .delete('/command/teamspaces/:teamspace_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.deleteCommandTeamspaceParams,
    query: CommandModel.deleteCommandTeamspaceQuery,
    response: {
      200: CommandModel.deleteCommandTeamspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Teamspaces'],
      summary: 'Delete a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:delete</code>\n\nMoves the teamspace to the trash, where it can be restored, as deleting a project does. Allowed for teamspace admins with full Command access and for organization admins. The gid of a project that isn't a teamspace returns 404. Returns an empty data record.",
      operationId: 'deleteCommandTeamspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:delete'] }],
    },
  })
  .get('/command/teamspaces/:teamspace_gid/tickets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandTeamspaceTicketsParams,
    query: CommandModel.getCommandTeamspaceTicketsQuery,
    response: {
      200: CommandModel.getCommandTeamspaceTicketsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Teamspaces'],
      summary: 'Get tickets in a teamspace',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a teamspace. Filters combine with AND. With filters, a page can hold fewer than `limit` tickets, or none, while `next_page` is still set, so keep following `next_page` until it's `null`. The gid of a project that isn't a teamspace returns 404.",
      operationId: 'getCommandTeamspaceTickets',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    },
  })
  .post('/command/tickets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommandModel.createCommandTicketQuery,
    body: CommandModel.createCommandTicketBody,
    response: {
      201: CommandModel.createCommandTicketResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Tickets'],
      summary: 'Create a ticket',
      description:
        '<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a ticket that is fully set up when the response returns. Send `teamspace`, `releases` or both. Returns the full record of the new ticket.',
      operationId: 'createCommandTicket',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    },
  })
  .get('/command/tickets/:ticket_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandTicketParams,
    query: CommandModel.getCommandTicketQuery,
    response: {
      200: CommandModel.getCommandTicketResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Tickets'],
      summary: 'Get a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command ticket. The gid of a task that isn't a ticket returns 404.",
      operationId: 'getCommandTicket',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    },
  })
  .put('/command/tickets/:ticket_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.updateCommandTicketParams,
    query: CommandModel.updateCommandTicketQuery,
    body: CommandModel.updateCommandTicketBody,
    response: {
      200: CommandModel.updateCommandTicketResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Tickets'],
      summary: 'Update a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a ticket returns 404. Returns the full record of the updated ticket.",
      operationId: 'updateCommandTicket',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    },
  })
  .delete('/command/tickets/:ticket_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.deleteCommandTicketParams,
    query: CommandModel.deleteCommandTicketQuery,
    response: {
      200: CommandModel.deleteCommandTicketResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Tickets'],
      summary: 'Delete a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the ticket to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a ticket returns 404. Returns an empty data record.",
      operationId: 'deleteCommandTicket',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:delete'] }],
    },
  })
  .post('/command/tickets/:ticket_gid/labels/add', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.addCommandTicketLabelsParams,
    query: CommandModel.addCommandTicketLabelsQuery,
    body: CommandModel.addCommandTicketLabelsBody,
    response: {
      200: CommandModel.addCommandTicketLabelsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Tickets'],
      summary: 'Add labels to a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nAdds labels from the ticket's teamspace to the ticket. Labels already on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
      operationId: 'addCommandTicketLabels',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    },
  })
  .post('/command/tickets/:ticket_gid/labels/remove', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.removeCommandTicketLabelsParams,
    query: CommandModel.removeCommandTicketLabelsQuery,
    body: CommandModel.removeCommandTicketLabelsBody,
    response: {
      200: CommandModel.removeCommandTicketLabelsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command Tickets'],
      summary: 'Remove labels from a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nRemoves labels from the ticket. Labels that aren't on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
      operationId: 'removeCommandTicketLabels',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    },
  })
  .get('/command/todos/:todo_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.getCommandTodoParams,
    query: CommandModel.getCommandTodoQuery,
    response: {
      200: CommandModel.getCommandTodoResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command To-dos'],
      summary: 'Get a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command to-do. The gid of a task that isn't a to-do returns 404.",
      operationId: 'getCommandTodo',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    },
  })
  .put('/command/todos/:todo_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.updateCommandTodoParams,
    query: CommandModel.updateCommandTodoQuery,
    body: CommandModel.updateCommandTodoBody,
    response: {
      200: CommandModel.updateCommandTodoResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command To-dos'],
      summary: 'Update a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a to-do returns 404. Returns the full record of the updated to-do.",
      operationId: 'updateCommandTodo',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    },
  })
  .delete('/command/todos/:todo_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommandModel.deleteCommandTodoParams,
    query: CommandModel.deleteCommandTodoQuery,
    response: {
      200: CommandModel.deleteCommandTodoResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command To-dos'],
      summary: 'Delete a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the to-do to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a to-do returns 404. Returns an empty data record.",
      operationId: 'deleteCommandTodo',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:delete'] }],
    },
  })
  .post('/command/tickets/:ticket_gid/todos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommandModel.createCommandTodoParams,
    query: CommandModel.createCommandTodoQuery,
    body: CommandModel.createCommandTodoBody,
    response: {
      201: CommandModel.createCommandTodoResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Command To-dos'],
      summary: 'Create a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a to-do on the ticket. Without `insert_before` or `insert_after`, the to-do goes at the end of the ticket's to-dos. A ticket can have at most 45 to-dos. Returns the full record of the new to-do.",
      operationId: 'createCommandTodo',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    },
  })
