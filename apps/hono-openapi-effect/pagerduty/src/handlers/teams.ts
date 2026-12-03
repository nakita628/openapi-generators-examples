import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ teams: Schema.Array(TeamSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ team: TeamSchema }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ team: TeamSchema }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ team: TeamSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('privileges')) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ team: TeamSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ team: TeamSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reassignment_team: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, escalation_policy_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, escalation_policy_id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      members: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            user: Schema.optionalKey(UserReferenceSchema),
                            role: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          'include[]': Schema.optionalKey(Schema.Literal('users')),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({
                      subscriptions: Schema.Array(
                        Schema.Struct({
                          subscription: Schema.optionalKey(NotificationSubscriptionSchema),
                          subscribable_name: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'The name of the subscribable',
                            }),
                          ),
                        }),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    subscriptions: Schema.optionalKey(
                      Schema.Array(NotificationSubscriptionWithContextSchema),
                    ),
                  }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscribables: Schema.Array(NotificationSubscribableSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    deleted_count: Schema.Number,
                    unauthorized_count: Schema.Number,
                    non_existent_count: Schema.Number,
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscribables: Schema.Array(NotificationSubscribableSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, user_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.Literals(['observer', 'responder', 'manager']).annotate({
              description: 'The role of the user on the team.',
            }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, user_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
