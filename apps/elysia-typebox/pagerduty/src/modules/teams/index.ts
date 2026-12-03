import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  CursorPaginationSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
  ReferenceSchema,
  TeamSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    CursorPagination: CursorPaginationSchema,
    NotificationSubscribable: NotificationSubscribableSchema,
    NotificationSubscription: NotificationSubscriptionSchema,
    NotificationSubscriptionWithContext: NotificationSubscriptionWithContextSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    Team: TeamSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/teams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.listTeamsQuery,
    headers: TeamsModel.listTeamsHeaders,
    response: {
      200: TeamsModel.listTeamsResponse200,
      400: TeamsModel.listTeamsResponse400,
      401: TeamsModel.listTeamsResponse401,
      402: TeamsModel.listTeamsResponse402,
      403: TeamsModel.listTeamsResponse403,
      429: TeamsModel.listTeamsResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List teams',
      description:
        'List teams of your PagerDuty account, optionally filtered by a search query.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      operationId: 'listTeams',
    },
  })
  .post('/teams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TeamsModel.createTeamHeaders,
    body: TeamsModel.createTeamBody,
    response: {
      201: TeamsModel.createTeamResponse201,
      400: TeamsModel.createTeamResponse400,
      401: TeamsModel.createTeamResponse401,
      402: TeamsModel.createTeamResponse402,
      403: TeamsModel.createTeamResponse403,
      429: TeamsModel.createTeamResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create a team',
      description:
        'Create a new Team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'createTeam',
    },
  })
  .get('/teams/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamParams,
    query: TeamsModel.getTeamQuery,
    headers: TeamsModel.getTeamHeaders,
    response: {
      200: TeamsModel.getTeamResponse200,
      400: TeamsModel.getTeamResponse400,
      401: TeamsModel.getTeamResponse401,
      402: TeamsModel.getTeamResponse402,
      403: TeamsModel.getTeamResponse403,
      404: TeamsModel.getTeamResponse404,
      429: TeamsModel.getTeamResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get a team',
      description:
        'Get details about an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      operationId: 'getTeam',
    },
  })
  .put('/teams/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.updateTeamParams,
    headers: TeamsModel.updateTeamHeaders,
    body: TeamsModel.updateTeamBody,
    response: {
      200: TeamsModel.updateTeamResponse200,
      401: TeamsModel.updateTeamResponse401,
      402: TeamsModel.updateTeamResponse402,
      403: TeamsModel.updateTeamResponse403,
      404: TeamsModel.updateTeamResponse404,
      429: TeamsModel.updateTeamResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update a team',
      description:
        'Update an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'updateTeam',
    },
  })
  .delete('/teams/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteTeamParams,
    query: TeamsModel.deleteTeamQuery,
    headers: TeamsModel.deleteTeamHeaders,
    response: {
      204: t.Void(),
      401: TeamsModel.deleteTeamResponse401,
      402: TeamsModel.deleteTeamResponse402,
      403: TeamsModel.deleteTeamResponse403,
      429: TeamsModel.deleteTeamResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Delete a team',
      description:
        'Remove an existing team.\n\nSucceeds only if the team has no associated Escalation Policies, Services, Schedules and Subteams.\n\nAll associated unresovled incidents will be reassigned to another team (if specified) or will loose team association, thus becoming account-level (with visibility implications).\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the API call return.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'deleteTeam',
    },
  })
  .get('/teams/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.listTeamsAuditRecordsParams,
    query: TeamsModel.listTeamsAuditRecordsQuery,
    headers: TeamsModel.listTeamsAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: TeamsModel.listTeamsAuditRecordsResponse400,
      401: TeamsModel.listTeamsAuditRecordsResponse401,
      402: TeamsModel.listTeamsAuditRecordsResponse402,
      403: TeamsModel.listTeamsAuditRecordsResponse403,
      404: TeamsModel.listTeamsAuditRecordsResponse404,
      429: TeamsModel.listTeamsAuditRecordsResponse429,
      500: TeamsModel.listTeamsAuditRecordsResponse500,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List audit records for a team',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listTeamsAuditRecords',
    },
  })
  .put('/teams/:id/escalation_policies/:escalation_policy_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.updateTeamEscalationPolicyParams,
    headers: TeamsModel.updateTeamEscalationPolicyHeaders,
    response: {
      204: t.Void(),
      400: TeamsModel.updateTeamEscalationPolicyResponse400,
      401: TeamsModel.updateTeamEscalationPolicyResponse401,
      402: TeamsModel.updateTeamEscalationPolicyResponse402,
      403: TeamsModel.updateTeamEscalationPolicyResponse403,
      404: TeamsModel.updateTeamEscalationPolicyResponse404,
      429: TeamsModel.updateTeamEscalationPolicyResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add an escalation policy to a team',
      description:
        'Add an escalation policy to a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'updateTeamEscalationPolicy',
    },
  })
  .delete('/teams/:id/escalation_policies/:escalation_policy_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteTeamEscalationPolicyParams,
    headers: TeamsModel.deleteTeamEscalationPolicyHeaders,
    response: {
      204: t.Void(),
      400: TeamsModel.deleteTeamEscalationPolicyResponse400,
      401: TeamsModel.deleteTeamEscalationPolicyResponse401,
      402: TeamsModel.deleteTeamEscalationPolicyResponse402,
      403: TeamsModel.deleteTeamEscalationPolicyResponse403,
      404: TeamsModel.deleteTeamEscalationPolicyResponse404,
      429: TeamsModel.deleteTeamEscalationPolicyResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove an escalation policy from a team',
      description:
        'Remove an escalation policy from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'deleteTeamEscalationPolicy',
    },
  })
  .get('/teams/:id/members', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.listTeamUsersParams,
    query: TeamsModel.listTeamUsersQuery,
    headers: TeamsModel.listTeamUsersHeaders,
    response: {
      200: TeamsModel.listTeamUsersResponse200,
      400: TeamsModel.listTeamUsersResponse400,
      401: TeamsModel.listTeamUsersResponse401,
      403: TeamsModel.listTeamUsersResponse403,
      404: TeamsModel.listTeamUsersResponse404,
      429: TeamsModel.listTeamUsersResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List members of a team',
      description:
        'Get information about members on a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      operationId: 'listTeamUsers',
    },
  })
  .get('/teams/:id/notification_subscriptions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamNotificationSubscriptionsParams,
    headers: TeamsModel.getTeamNotificationSubscriptionsHeaders,
    response: {
      200: TeamsModel.getTeamNotificationSubscriptionsResponse200,
      400: TeamsModel.getTeamNotificationSubscriptionsResponse400,
      401: TeamsModel.getTeamNotificationSubscriptionsResponse401,
      403: TeamsModel.getTeamNotificationSubscriptionsResponse403,
      404: TeamsModel.getTeamNotificationSubscriptionsResponse404,
      429: TeamsModel.getTeamNotificationSubscriptionsResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List Team Notification Subscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given Team has.\n\n<!-- theme: warning -->\n> Teams must be added through `POST /teams/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
      operationId: 'getTeamNotificationSubscriptions',
    },
  })
  .post('/teams/:id/notification_subscriptions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.createTeamNotificationSubscriptionsParams,
    headers: TeamsModel.createTeamNotificationSubscriptionsHeaders,
    body: TeamsModel.createTeamNotificationSubscriptionsBody,
    response: {
      200: TeamsModel.createTeamNotificationSubscriptionsResponse200,
      400: TeamsModel.createTeamNotificationSubscriptionsResponse400,
      401: TeamsModel.createTeamNotificationSubscriptionsResponse401,
      403: TeamsModel.createTeamNotificationSubscriptionsResponse403,
      422: TeamsModel.createTeamNotificationSubscriptionsResponse422,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create Team Notification Subscriptions',
      description:
        'Create new Notification Subscriptions for the given Team.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'createTeamNotificationSubscriptions',
    },
  })
  .post('/teams/:id/notification_subscriptions/unsubscribe', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.removeTeamNotificationSubscriptionsParams,
    headers: TeamsModel.removeTeamNotificationSubscriptionsHeaders,
    body: TeamsModel.removeTeamNotificationSubscriptionsBody,
    response: {
      200: TeamsModel.removeTeamNotificationSubscriptionsResponse200,
      401: TeamsModel.removeTeamNotificationSubscriptionsResponse401,
      403: TeamsModel.removeTeamNotificationSubscriptionsResponse403,
      404: TeamsModel.removeTeamNotificationSubscriptionsResponse404,
      422: TeamsModel.removeTeamNotificationSubscriptionsResponse422,
    },
    detail: {
      tags: ['Teams'],
      description:
        'Unsubscribe the given Team from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'removeTeamNotificationSubscriptions',
    },
  })
  .put('/teams/:id/users/:user_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.updateTeamUserParams,
    headers: TeamsModel.updateTeamUserHeaders,
    body: TeamsModel.updateTeamUserBody,
    response: {
      204: t.Void(),
      400: TeamsModel.updateTeamUserResponse400,
      401: TeamsModel.updateTeamUserResponse401,
      402: TeamsModel.updateTeamUserResponse402,
      403: TeamsModel.updateTeamUserResponse403,
      404: TeamsModel.updateTeamUserResponse404,
      429: TeamsModel.updateTeamUserResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add a user to a team',
      description:
        'Add a user to a team. Attempting to add a user with the `read_only_user` role will return a 400 error.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'updateTeamUser',
    },
  })
  .delete('/teams/:id/users/:user_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteTeamUserParams,
    headers: TeamsModel.deleteTeamUserHeaders,
    response: {
      204: t.Void(),
      400: TeamsModel.deleteTeamUserResponse400,
      401: TeamsModel.deleteTeamUserResponse401,
      402: TeamsModel.deleteTeamUserResponse402,
      403: TeamsModel.deleteTeamUserResponse403,
      404: TeamsModel.deleteTeamUserResponse404,
      429: TeamsModel.deleteTeamUserResponse429,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove a user from a team',
      description:
        'Remove a user from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      operationId: 'deleteTeamUser',
    },
  })
