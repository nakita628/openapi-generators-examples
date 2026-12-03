import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuditRecordResponseSchemaSchema,
  UserReferenceSchema,
  TeamSchema,
  PaginationSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      tags: ['Teams'],
      operationId: 'listTeams',
      description:
        'List teams of your PagerDuty account, optionally filtered by a search query.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      summary: 'List teams',
      responses: {
        '200': {
          description: 'A paginated array of teams.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([PaginationSchema, v.object({ teams: v.array(TeamSchema) })]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    teams: [
                      {
                        id: 'PQ9K7I8',
                        type: 'team',
                        summary: 'Engineering',
                        self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                        html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        name: 'Engineering',
                        description: 'All engineering',
                      },
                    ],
                    limit: 100,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(v.string()),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams',
    describeRoute({
      tags: ['Teams'],
      operationId: 'createTeam',
      description:
        'Create a new Team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Create a team',
      responses: {
        '201': {
          description: 'The team that was created.',
          content: {
            'application/json': {
              schema: resolver(v.object({ team: TeamSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    team: {
                      id: 'PQ9K7I8',
                      type: 'team',
                      summary: 'Engineering',
                      self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                      html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                      name: 'Engineering',
                      description: 'All engineering',
                      default_role: 'manager',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ team: TeamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'getTeam',
      description:
        'Get details about an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      summary: 'Get a team',
      responses: {
        '200': {
          description: 'The team requested.',
          content: {
            'application/json': {
              schema: resolver(v.object({ team: TeamSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    team: {
                      id: 'PQ9K7I8',
                      type: 'team',
                      summary: 'Engineering',
                      self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                      html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                      name: 'Engineering',
                      description: 'All engineering',
                      default_role: 'manager',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ 'include[]': v.literal('privileges') }))),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'updateTeam',
      description:
        'Update an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Update a team',
      responses: {
        '200': {
          description: 'The team that was updated.',
          content: {
            'application/json': {
              schema: resolver(v.object({ team: TeamSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    team: {
                      id: 'PQ9K7I8',
                      type: 'team',
                      summary: 'Engineering',
                      self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                      html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                      name: 'Engineering',
                      description: 'All engineering',
                      default_role: 'manager',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ team: TeamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'deleteTeam',
      description:
        'Remove an existing team.\n\nSucceeds only if the team has no associated Escalation Policies, Services, Schedules and Subteams.\n\nAll associated unresovled incidents will be reassigned to another team (if specified) or will loose team association, thus becoming account-level (with visibility implications).\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the API call return.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Delete a team',
      responses: {
        '204': { description: 'The team was deleted successfully.' },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ reassignment_team: v.string() }))),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/audit/records',
    describeRoute({
      tags: ['Teams'],
      operationId: 'listTeamsAuditRecords',
      summary: 'List audit records for a team',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(AuditRecordResponseSchemaSchema),
              examples: { response: { $ref: '#/components/examples/AuditRecordTeamResponse' } },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/escalation_policies/:escalation_policy_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'updateTeamEscalationPolicy',
      description:
        'Add an escalation policy to a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Add an escalation policy to a team',
      responses: {
        '204': { description: 'The escalation policy was added to the team.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string(), escalation_policy_id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/escalation_policies/:escalation_policy_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'deleteTeamEscalationPolicy',
      description:
        'Remove an escalation policy from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Remove an escalation policy from a team',
      responses: {
        '204': { description: 'The escalation policy was removed from the team.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string(), escalation_policy_id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/members',
    describeRoute({
      tags: ['Teams'],
      operationId: 'listTeamUsers',
      description:
        'Get information about members on a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      summary: 'List members of a team',
      responses: {
        '200': {
          description: 'A paginated array of users within the requested team.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  PaginationSchema,
                  v.partial(
                    v.object({
                      members: v.array(
                        v.partial(v.object({ user: UserReferenceSchema, role: v.string() })),
                      ),
                    }),
                  ),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    members: [
                      {
                        user: {
                          id: 'P0XJYI9',
                          type: 'user_reference',
                          summary: 'Jane Doe',
                          self: 'https://api.pagerduty.com/users/P0XJYI9',
                          html_url: 'https://subdomain.pagerduty.com/users/P0XJYI9',
                        },
                        role: 'manager',
                      },
                    ],
                    limit: 100,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'include[]': v.optional(v.literal('users')),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/notification_subscriptions',
    describeRoute({
      summary: 'List Team Notification Subscriptions',
      tags: ['Teams'],
      operationId: 'getTeamNotificationSubscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given Team has.\n\n<!-- theme: warning -->\n> Teams must be added through `POST /teams/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  PaginationSchema,
                  v.object({
                    subscriptions: v.array(
                      v.partial(
                        v.object({
                          subscription: NotificationSubscriptionSchema,
                          subscribable_name: v.pipe(
                            v.nullable(v.string()),
                            v.description('The name of the subscribable'),
                          ),
                        }),
                      ),
                    ),
                  }),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    subscriptions: [
                      {
                        subscription: {
                          subscriber_id: 'PD1234',
                          subscriber_type: 'team',
                          subscribable_id: 'PD1234',
                          subscribable_type: 'incident',
                          subscribable_name: null,
                          account_id: 'PD1234',
                        },
                      },
                      {
                        subscription: {
                          subscriber_id: 'PD1234',
                          subscriber_type: 'team',
                          subscribable_id: 'PD1234',
                          subscribable_type: 'business_service',
                          subscribable_name: 'Online Payment',
                          account_id: 'PD1234',
                        },
                      },
                    ],
                    limit: 2,
                    offset: 0,
                    total: 1000,
                    more: true,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:id/notification_subscriptions',
    describeRoute({
      summary: 'Create Team Notification Subscriptions',
      tags: ['Teams'],
      operationId: 'createTeamNotificationSubscriptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    subscriptions: [
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'incident',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'success',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'duplicate',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1235',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'unauthorized',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
      description:
        'Create new Notification Subscriptions for the given Team.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    validator(
      'json',
      v.object({
        subscribables: v.pipe(
          v.array(NotificationSubscribableSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:id/notification_subscriptions/unsubscribe',
    describeRoute({
      tags: ['Teams'],
      operationId: 'removeTeamNotificationSubscriptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  deleted_count: v.number(),
                  unauthorized_count: v.number(),
                  non_existent_count: v.number(),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: { deleted_count: 1, unauthorized_count: 1, non_existent_count: 0 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      description:
        'Unsubscribe the given Team from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    validator(
      'json',
      v.object({
        subscribables: v.pipe(
          v.array(NotificationSubscribableSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/users/:user_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'updateTeamUser',
      description:
        'Add a user to a team. Attempting to add a user with the `read_only_user` role will return a 400 error.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Add a user to a team',
      responses: {
        '204': { description: 'The user was added to the team.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string(), user_id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          role: v.pipe(
            v.picklist(['observer', 'responder', 'manager']),
            v.description('The role of the user on the team.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/users/:user_id',
    describeRoute({
      tags: ['Teams'],
      operationId: 'deleteTeamUser',
      description:
        'Remove a user from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      summary: 'Remove a user from a team',
      responses: {
        '204': { description: 'The user was removed to the team.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string(), user_id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
