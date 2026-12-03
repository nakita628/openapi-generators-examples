import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StatusUpdateNotificationRuleSchema,
  AuditRecordResponseSchemaSchema,
  LicenseReferenceSchema,
  OAuthDelegationSchema,
  UserOAuthDelegationsSchema,
  NotificationRuleSchema,
  EmailContactMethodSchema,
  PhoneContactMethodSchema,
  WhatsAppContactMethodSchema,
  PushContactMethodSchema,
  UserSessionSchema,
  UserSchema,
  PaginationSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  HandoffNotificationRuleSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      tags: ['Users'],
      operationId: 'listUsers',
      description:
        'List users of your PagerDuty account, optionally filtered by a search query.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      summary: 'List users',
      responses: {
        '200': {
          description: 'A paginated array of users.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ users: Schema.Array(UserSchema) })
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
                    users: [
                      {
                        id: 'PXPGF42',
                        type: 'user',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        name: 'Earline Greenholt',
                        email: '125.greenholt.earline@graham.name',
                        time_zone: 'America/Lima',
                        color: 'green',
                        role: 'admin',
                        avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                        description: "I'm the boss",
                        invitation_sent: false,
                        created_via_sso: true,
                        contact_methods: [
                          {
                            id: 'PTDVERC',
                            type: 'email_contact_method_reference',
                            summary: 'Default',
                            self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                          },
                        ],
                        notification_rules: [
                          {
                            id: 'P8GRWKK',
                            type: 'assignment_notification_rule_reference',
                            summary: 'Default',
                            self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/P8GRWKK',
                            html_url: null,
                          },
                        ],
                        job_title: 'Director of Engineering',
                        teams: [
                          {
                            id: 'PQ9K7I8',
                            type: 'team_reference',
                            summary: 'Engineering',
                            self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                            html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                          },
                        ],
                      },
                      {
                        id: 'PAM4FGS',
                        type: 'user',
                        summary: 'Kyler Kuhn',
                        self: 'https://api.pagerduty.com/users/PAM4FGS',
                        html_url: 'https://subdomain.pagerduty.com/users/PAM4FGS',
                        name: 'Kyler Kuhn',
                        email: '126_dvm_kyler_kuhn@beahan.name',
                        time_zone: 'Asia/Hong_Kong',
                        color: 'red',
                        role: 'admin',
                        avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                        description: 'Actually, I am the boss',
                        invitation_sent: false,
                        created_via_sso: false,
                        contact_methods: [
                          {
                            id: 'PVMGSML',
                            type: 'email_contact_method_reference',
                            summary: 'Work',
                            self: 'https://api.pagerduty.com/users/PAM4FGS/contact_methods/PVMGSMLL',
                          },
                        ],
                        notification_rules: [
                          {
                            id: 'P8GRWKK',
                            type: 'assignment_notification_rule_reference',
                            summary: 'Default',
                            self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/P8GRWKK',
                            html_url: null,
                          },
                        ],
                        job_title: 'Senior Engineer',
                        teams: [
                          {
                            id: 'PQ9K7I8',
                            type: 'team_reference',
                            summary: 'Engineering',
                            self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                            html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                          },
                        ],
                      },
                    ],
                    limit: 25,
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          'team_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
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
          'include[]': Schema.optionalKey(
            Schema.Literals(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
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
  .post(
    '/users',
    describeRoute({
      tags: ['Users'],
      operationId: 'createUser',
      description:
        'Create a new user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      summary: 'Create a user',
      responses: {
        '201': {
          description: 'The user that was created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ user: UserSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    user: {
                      id: 'PXPGF42',
                      type: 'user',
                      summary: 'Earline Greenholt',
                      self: 'https://api.pagerduty.com/users/PXPGF42',
                      html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      name: 'Earline Greenholt',
                      email: '125.greenholt.earline@graham.name',
                      time_zone: 'America/Lima',
                      color: 'green',
                      role: 'admin',
                      avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                      description: "I'm the boss",
                      invitation_sent: false,
                      created_via_sso: true,
                      contact_methods: [
                        {
                          id: 'PTDVERC',
                          type: 'email_contact_method_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                        },
                      ],
                      notification_rules: [
                        {
                          id: 'P8GRWKK',
                          type: 'assignment_notification_rule_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/P8GRWKK',
                          html_url: null,
                        },
                      ],
                      job_title: 'Director of Engineering',
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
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
          from: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: (() => {
            const M0 = UserSchema
            const M1 = Schema.Struct({
              license: Schema.optionalKey(
                (() => {
                  const M0 = Schema.Unknown.annotate({
                    description: 'The License assigned to the User',
                  })
                  const M1 = LicenseReferenceSchema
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUser',
      description:
        'Get details about an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      summary: 'Get a user',
      responses: {
        '200': {
          description: 'The user requested.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ user: UserSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    user: {
                      id: 'PXPGF42',
                      type: 'user',
                      summary: 'Earline Greenholt',
                      self: 'https://api.pagerduty.com/users/PXPGF42',
                      html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      name: 'Earline Greenholt',
                      email: '125.greenholt.earline@graham.name',
                      time_zone: 'America/Lima',
                      color: 'green',
                      role: 'admin',
                      avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                      description: "I'm the boss",
                      invitation_sent: false,
                      created_via_sso: true,
                      contact_methods: [
                        {
                          id: 'PTDVERC',
                          type: 'email_contact_method_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                        },
                      ],
                      notification_rules: [
                        {
                          id: 'P8GRWKK',
                          type: 'assignment_notification_rule_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/P8GRWKK',
                          html_url: null,
                        },
                      ],
                      job_title: 'Director of Engineering',
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      http_cal_url: 'https://webcal.pagerduty.com/private/ABCDEFGHIJKLMNOP/feed',
                      web_cal_url: 'webcal://webcal.pagerduty.com/private/ABCDEFGHIJKLMNOP/feed',
                    },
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
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'contact_methods',
              'notification_rules',
              'teams',
              'subdomains',
              'calendar_urls',
            ]),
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
    '/users/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'updateUser',
      description:
        'Update an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      summary: 'Update a user',
      responses: {
        '200': {
          description: 'The user that was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ user: UserSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    user: {
                      id: 'PXPGF42',
                      type: 'user',
                      summary: 'Earline Greenholt',
                      self: 'https://api.pagerduty.com/users/PXPGF42',
                      html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      name: 'Earline Greenholt',
                      email: '125.greenholt.earline@graham.name',
                      time_zone: 'America/Lima',
                      color: 'green',
                      role: 'admin',
                      avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                      description: "I'm the boss",
                      invitation_sent: false,
                      created_via_sso: true,
                      contact_methods: [
                        {
                          id: 'PTDVERC',
                          type: 'email_contact_method_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                        },
                      ],
                      notification_rules: [
                        {
                          id: 'P8GRWKK',
                          type: 'assignment_notification_rule_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/P8GRWKK',
                          html_url: null,
                        },
                      ],
                      job_title: 'Director of Engineering',
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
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
          user: (() => {
            const M0 = UserSchema
            const M1 = Schema.Struct({
              license: Schema.optionalKey(
                (() => {
                  const M0 = Schema.Unknown.annotate({
                    description: 'The License assigned to the User',
                  })
                  const M1 = LicenseReferenceSchema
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteUser',
      description:
        'Remove an existing user.\n\nReturns 400 if the user has assigned incidents unless your [pricing plan](https://www.pagerduty.com/pricing) has the `offboarding` feature and the account is [configured](https://support.pagerduty.com/docs/offboarding#section-additional-configurations) appropriately.\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the api call return.\n\n[*Learn more about `offboarding` feature*](https://support.pagerduty.com/docs/offboarding).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      summary: 'Delete a user',
      responses: {
        '204': { description: 'The user was deleted successfully.' },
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
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/audit/records',
    describeRoute({
      tags: ['Users'],
      operationId: 'listUsersAuditRecords',
      summary: 'List audit records for a user',
      description:
        'The response will include audit records with changes that are made to the identified user not changes made by the identified user.\n\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
              examples: { response: { $ref: '#/components/examples/AuditRecordUserResponse' } },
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
  .get(
    '/users/:id/contact_methods',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserContactMethods',
      description:
        'List contact methods of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
      summary: "List a user's contact methods",
      responses: {
        '200': {
          description: 'A list of contact methods.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact_methods: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          PhoneContactMethodSchema,
                          PushContactMethodSchema,
                          EmailContactMethodSchema,
                          WhatsAppContactMethodSchema,
                        ]),
                      ),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    contact_methods: [
                      {
                        id: 'PXPGF42',
                        type: 'email_contact_method',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_method/PXPGF42',
                        label: 'Work',
                        address: 'grady.haylie.126@hickle.net',
                        send_short_email: false,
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/contact_methods',
    describeRoute({
      tags: ['Users'],
      operationId: 'createUserContactMethod',
      description:
        'Create a new contact method for the User.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
      summary: 'Create a user contact method',
      responses: {
        '201': {
          description: 'The contact method that was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact_method: Schema.optionalKey(
                      Schema.Union([
                        PhoneContactMethodSchema,
                        PushContactMethodSchema,
                        EmailContactMethodSchema,
                      ]),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    contact_method: {
                      id: 'PXPGF42',
                      type: 'email_contact_method',
                      summary: 'Work',
                      self: 'https://api.pagerduty.com/users/PXPGF42/contact_method/PXPGF42',
                      label: 'Work',
                      address: 'grady.haylie.126@hickle.net',
                      send_short_email: false,
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_method: Schema.Union([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
            WhatsAppContactMethodSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/contact_methods/:contact_method_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserContactMethod',
      description:
        "Get details about a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
      summary: "Get a user's contact method",
      responses: {
        '200': {
          description: "The user's contact method requested.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact_method: Schema.optionalKey(
                      Schema.Union([
                        PhoneContactMethodSchema,
                        PushContactMethodSchema,
                        EmailContactMethodSchema,
                      ]),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    contact_method: {
                      id: 'PXPGF42',
                      type: 'email_contact_method',
                      summary: 'Work',
                      self: 'https://api.pagerduty.com/users/PXPGF42/contact_method/PXPGF42',
                      label: 'Work',
                      address: 'grady.haylie.126@hickle.net',
                      send_short_email: false,
                    },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, contact_method_id: Schema.String }),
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
    '/users/:id/contact_methods/:contact_method_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'updateUserContactMethod',
      description:
        "Update a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      summary: "Update a user's contact method",
      responses: {
        '200': {
          description: "The user's contact method that was updated.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contact_method: Schema.optionalKey(
                      Schema.Union([
                        PhoneContactMethodSchema,
                        PushContactMethodSchema,
                        EmailContactMethodSchema,
                      ]),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    contact_method: {
                      id: 'PXPGF42',
                      type: 'email_contact_method',
                      summary: 'Work',
                      self: 'https://api.pagerduty.com/users/PXPGF42/contact_method/PXPGF42',
                      label: 'Work',
                      address: 'grady.haylie.126@hickle.net',
                      send_short_email: false,
                    },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, contact_method_id: Schema.String }),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_method: Schema.Union([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
            WhatsAppContactMethodSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/contact_methods/:contact_method_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteUserContactMethod',
      description:
        "Remove a user's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      summary: "Delete a user's contact method",
      responses: {
        '204': { description: 'The contact method was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, contact_method_id: Schema.String }),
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
    '/users/:id/oauth_delegations',
    describeRoute({
      summary: "List a user's delegations",
      description:
        'Get a list of OAuth delegations for a specific user.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      tags: ['Users'],
      operationId: 'listUserDelegations',
      responses: {
        '200': {
          description: 'Delegations retrieved sucessfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserOAuthDelegationsSchema)),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    oauth_delegations: [
                      {
                        id: 'e53326c6-a713-409c-8f7e-ps1xczid',
                        type: 'web',
                        client_id: 'PagerDutyLogin',
                        self: 'https://api.pagerduty.com/users/PXPGF42/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
                        created_at: '2026-01-01T12:00:00Z',
                        expires_at: '2026-01-08T12:00:00Z',
                        status: 'issued',
                        scope: 'openid profile',
                      },
                    ],
                    limit: 25,
                    more: false,
                    next_cursor: null,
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delegation_type: Schema.optionalKey(Schema.Literals(['mobile', 'web', 'integration'])),
          status: Schema.optionalKey(Schema.Literals(['issued', 'revoked'])),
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
    '/users/:id/oauth_delegations/:delegation_id',
    describeRoute({
      summary: "Get a user's delegation",
      description:
        'Get details about a specific OAuth delegation.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions/{session_id}` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      tags: ['Users'],
      operationId: 'getUserDelegation',
      responses: {
        '200': {
          description: 'Delegation retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthDelegationSchema)),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    oauth_delegation: {
                      client_id: 'PagerDutyLogin',
                      created_at: '2026-01-01T12:00:00Z',
                      expires_at: '2026-01-08T12:00:00Z',
                      id: 'e53326c6-a713-409c-8f7e-ps1xczid',
                      scope: 'openid profile',
                      self: 'https://api.pagerduty.com/users/PXPGF42/oauth_delegations/e53326c6-a713-409c-8f7e-ps1xczid',
                      status: 'issued',
                      type: 'web',
                    },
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
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, delegation_id: Schema.String })),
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
    '/users/:id/license',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserLicense',
      description:
        'Get the License allocated to a User\n\nScoped OAuth requires: `licenses.read`\n',
      summary: 'Get the License allocated to a User',
      responses: {
        '200': {
          description: 'The License allocated to the User',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.Unknown })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    license: {
                      id: 'PIP248G',
                      name: 'Business (Full User)',
                      description: 'Event Intelligence',
                      valid_roles: [
                        'owner',
                        'admin',
                        'user',
                        'limited_user',
                        'observer',
                        'restricted_access',
                      ],
                      role_group: 'FullUser',
                      summary: 'Business (Full User)',
                      type: 'license',
                      self: null,
                      html_url: null,
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserNotificationRules',
      description:
        'List notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
      summary: "List a user's notification rules",
      responses: {
        '200': {
          description: 'A list of notification rules.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ notification_rules: Schema.Array(NotificationRuleSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    notification_rules: [
                      {
                        id: 'PXPGF42',
                        type: 'assignment_notification_rule',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/PPSCXAN',
                        start_delay_in_minutes: 0,
                        contact_method: {
                          id: 'PXPGF42',
                          type: 'email_contact_method_reference',
                          summary: 'Work',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                          html_url: null,
                        },
                        created_at: '2016-02-01T16:06:27-05:00',
                        urgency: 'high',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include[]': Schema.optionalKey(Schema.Literal('contact_methods')),
          urgency: Schema.optionalKey(Schema.Literals(['high', 'low', 'all'])),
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
    '/users/:id/notification_rules',
    describeRoute({
      tags: ['Users'],
      operationId: 'createUserNotificationRule',
      description:
        'Create a new notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
      summary: 'Create a user notification rule',
      responses: {
        '201': {
          description: 'The notification rule that was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ notification_rule: NotificationRuleSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    notification_rule: {
                      id: 'PXPGF42',
                      type: 'assignment_notification_rule',
                      summary: 'Work',
                      self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/PPSCXAN',
                      start_delay_in_minutes: 0,
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                        html_url: null,
                      },
                      created_at: '2016-02-01T16:06:27-05:00',
                      urgency: 'high',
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
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_rule: NotificationRuleSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/notification_rules/:notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserNotificationRule',
      description:
        "Get details about a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
      summary: "Get a user's notification rule",
      responses: {
        '200': {
          description: "The user's notification rule requested.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ notification_rule: NotificationRuleSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    notification_rule: {
                      id: 'PXPGF42',
                      type: 'assignment_notification_rule',
                      summary: 'Work',
                      self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/PPSCXAN',
                      start_delay_in_minutes: 0,
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                      },
                      created_at: '2016-02-01T16:06:27-05:00',
                      urgency: 'high',
                    },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, notification_rule_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('contact_methods')) }),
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
    '/users/:id/notification_rules/:notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'updateUserNotificationRule',
      description:
        "Update a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      summary: "Update a user's notification rule",
      responses: {
        '200': {
          description: "The user's notification rule that was updated.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ notification_rule: Schema.optionalKey(NotificationRuleSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    notification_rule: {
                      id: 'PXPGF42',
                      type: 'assignment_notification_rule',
                      summary: 'Work',
                      self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/PPSCXAN',
                      start_delay_in_minutes: 0,
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                      },
                      created_at: '2016-02-01T16:06:27-05:00',
                      urgency: 'high',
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, notification_rule_id: Schema.String }),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_rule: NotificationRuleSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/notification_rules/:notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteUserNotificationRule',
      description:
        "Remove a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      summary: "Delete a user's notification rule",
      responses: {
        '204': { description: 'The notification rule was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, notification_rule_id: Schema.String }),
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
    '/users/:id/notification_subscriptions',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserNotificationSubscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
      summary: 'List Notification Subscriptions',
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
                          subscriber_type: 'user',
                          subscribable_id: 'PD1234',
                          subscribable_type: 'incident',
                          subscribable_name: null,
                          account_id: 'PD1234',
                        },
                      },
                      {
                        subscription: {
                          subscriber_id: 'PD1234',
                          subscriber_type: 'user',
                          subscribable_id: 'PD1234',
                          subscribable_type: 'business_service',
                          subscribable_name: 'business service name',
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
    '/users/:id/notification_subscriptions',
    describeRoute({
      summary: 'Create Notification Subcriptions',
      operationId: 'createUserNotificationSubscriptions',
      tags: ['Users'],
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
                        subscriber_type: 'user',
                        result: 'success',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'user',
                        result: 'duplicate',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1235',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'user',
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
        'Create new Notification Subscriptions for the given User.\n\nScoped OAuth requires: `subscribers.write`\n',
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
    '/users/:id/notification_subscriptions/unsubscribe',
    describeRoute({
      summary: 'Remove Notification Subscriptions',
      tags: ['Users'],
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
      operationId: 'unsubscribeUserNotificationSubscriptions',
      description:
        'Unsubscribe the given User from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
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
  .get(
    '/users/:id/oncall_handoff_notification_rules',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserHandoffNotificationRules',
      description:
        'List Handoff Notification Rules of your PagerDuty User.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      summary: "List a User's Handoff Notification Rules",
      responses: {
        '200': {
          description: 'A list of Handoff Notification Rules.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oncall_handoff_notification_rules: Schema.Array(HandoffNotificationRuleSchema),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    oncall_handoff_notification_rules: [
                      {
                        id: 'PXPGF42',
                        handoff_type: 'both',
                        notify_advance_in_minutes: 0,
                        contact_method: {
                          id: 'PXPGF42',
                          type: 'email_contact_method_reference',
                          summary: 'Work',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                        },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/oncall_handoff_notification_rules',
    describeRoute({
      tags: ['Users'],
      operationId: 'createUserHandoffNotificationRule',
      description:
        'Create a new Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      summary: 'Create a User Handoff Notification Rule',
      responses: {
        '201': {
          description: 'The Handoff Notification Rule that was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    oncall_handoff_notification_rule: {
                      id: 'PXPGF42',
                      handoff_type: 'both',
                      notify_advance_in_minutes: 180,
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                      },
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserHandoffNotifiactionRule',
      description:
        "Get details about a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
      summary: "Get a user's handoff notification rule",
      responses: {
        '200': {
          description: "The user's handoff notification rule requested.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    oncall_handoff_notification_rule: {
                      id: 'PXPGF42',
                      handoff_type: 'both',
                      notify_advance_in_minutes: 60,
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                      },
                    },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, oncall_handoff_notification_rule_id: Schema.String }),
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
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'updateUserHandoffNotification',
      description:
        "Update a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      summary: "Update a User's Handoff Notification Rule",
      responses: {
        '200': {
          description: "The User's Handoff Notification Rule that was updated.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oncall_handoff_notification_rule: Schema.optionalKey(
                      HandoffNotificationRuleSchema,
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    oncall_handoff_notification_rule: {
                      id: 'PXPGF42',
                      handoff_type: 'oncall',
                      notify_advance_in_minutes: 30,
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                      },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, oncall_handoff_notification_rule_id: Schema.String }),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteUserHandoffNotificationRule',
      description:
        "Remove a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      summary: "Delete a User's Handoff Notification rule",
      responses: {
        '204': { description: 'The handoff notification rule was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, oncall_handoff_notification_rule_id: Schema.String }),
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
    '/users/:id/sessions',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserSessions',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [List OAuth Delegations endpoint](https://developer.pagerduty.com/api-reference/4f8e257df4468-list-a-user-s-delegations) instead.\n\nList active sessions of a PagerDuty user.\n\nBeginning November 2021, active sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n',
      summary: "List a user's active sessions",
      deprecated: true,
      responses: {
        '200': {
          description: "A list of the user's active sessions.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ user_sessions: Schema.Array(UserSessionSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    user_sessions: [
                      {
                        id: 'PXPGF42',
                        user_id: 'PXPGF42',
                        created_at: '2018-10-06T21:30:42Z',
                        summary:
                          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.131 Safari/537.36',
                        type: 'browser',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/sessions',
    describeRoute({
      deprecated: true,
      tags: ['Users'],
      operationId: 'deleteUserSessions',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete all user sessions.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nIf you are interested in deleting mobile app sessions, refer to the Delete OAuth Delegations endpoint.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n',
      summary: 'Delete all user sessions',
      responses: {
        '204': { description: 'The user sessions were all deleted successfully.' },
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
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/sessions/:type/:session_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserSession',
      description:
        "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [Get OAuth Delegation endpoint](https://developer.pagerduty.com/api-reference/3e32112cd7324-get-a-user-s-delegation) instead.\nGet details about a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n",
      summary: "Get a user's session",
      deprecated: true,
      responses: {
        '200': {
          description: "The user's session requested.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ user_session: UserSessionSchema })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    user_session: {
                      id: 'PXPGF42',
                      user_id: 'PXPGF42',
                      created_at: '2018-10-06T21:30:42Z',
                      summary:
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.131 Safari/537.36',
                      type: 'browser',
                    },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.String, session_id: Schema.String }),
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
    '/users/:id/sessions/:type/:session_id',
    describeRoute({
      deprecated: true,
      tags: ['Users'],
      operationId: 'deleteUserSession',
      description:
        "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n",
      summary: "Delete a user's session",
      responses: {
        '204': { description: 'The user session was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.String, session_id: Schema.String }),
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
    '/users/:id/status_update_notification_rules',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserStatusUpdateNotificationRules',
      description:
        'List status update notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      summary: "List a user's status update notification rules",
      responses: {
        '200': {
          description: 'A list of status update notification rules.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status_update_notification_rules: Schema.Array(
                      StatusUpdateNotificationRuleSchema,
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status_update_notification_rules: [
                      {
                        id: 'PXPGF42',
                        type: 'status_update_notification_rule',
                        summary: 'contact method PXPGF42 used as status_update_notification_rule',
                        self: 'https://api.pagerduty.com/users/PXPGF42/status_update_notification_rules/PPSCXAN',
                        contact_method: {
                          id: 'PXPGF42',
                          type: 'email_contact_method_reference',
                          summary: 'Work',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                          html_url: null,
                        },
                        created_at: '2016-02-01T16:06:27-05:00',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('contact_methods')) }),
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
    '/users/:id/status_update_notification_rules',
    describeRoute({
      tags: ['Users'],
      operationId: 'createUserStatusUpdateNotificationRule',
      description:
        'Create a new status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      summary: 'Create a user status update notification rule',
      responses: {
        '201': {
          description: 'The status update notification rule that was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status_update_notification_rule: StatusUpdateNotificationRuleSchema,
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status_update_notification_rule: {
                      id: 'PXPGF42',
                      type: 'status_update_notification_rule',
                      summary: 'contact method PXPGF42 used as status_update_notification_rule',
                      self: 'https://api.pagerduty.com/users/PXPGF42/status_update_notification_rules/PPSCXAN',
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                        html_url: null,
                      },
                      created_at: '2016-02-01T16:06:27-05:00',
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserStatusUpdateNotificationRule',
      description:
        "Get details about a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
      summary: "Get a user's status update notification rule",
      responses: {
        '200': {
          description: "The user's status update notification rule requested.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ notification_rule: StatusUpdateNotificationRuleSchema }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    notification_rule: {
                      id: 'PXPGF42',
                      type: 'status_update_notification_rule',
                      summary: 'contact method PXPGF42 used as status_update_notification_rule',
                      self: 'https://api.pagerduty.com/users/PXPGF42/status_update_notification_rules/PPSCXAN',
                      contact_method: {
                        id: 'PTDVERC',
                        type: 'email_contact_method_reference',
                        summary: 'Default',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                        html_url: null,
                      },
                      created_at: '2016-02-01T16:06:27-05:00',
                    },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, status_update_notification_rule_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('contact_methods')) }),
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
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'updateUserStatusUpdateNotificationRule',
      description:
        "Update a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      summary: "Update a user's status update notification rule",
      responses: {
        '200': {
          description: "The user's status update notification rule that was updated.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    notification_rule: Schema.optionalKey(StatusUpdateNotificationRuleSchema),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status_update_notification_rule: {
                      id: 'PXPGF42',
                      type: 'status_update_notification_rule',
                      summary: 'contact method PXPGF42 used as status_update_notification_rule',
                      self: 'https://api.pagerduty.com/users/PXPGF42/status_update_notification_rules/PPSCXAN',
                      contact_method: {
                        id: 'PXPGF42',
                        type: 'email_contact_method_reference',
                        summary: 'Work',
                        self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PXPGF42',
                        html_url: null,
                      },
                      created_at: '2016-02-01T16:06:27-05:00',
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, status_update_notification_rule_id: Schema.String }),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteUserStatusUpdateNotificationRule',
      description:
        "Remove a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      summary: "Delete a user's status update notification rule",
      responses: {
        '204': { description: 'The status update notification rule was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, status_update_notification_rule_id: Schema.String }),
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
    '/users/:id/regenerate_private_url_key',
    describeRoute({
      tags: ['Users'],
      operationId: 'regenerateUserPrivateUrlKey',
      summary: "Regenerate a user's calendar feed URL key",
      description:
        "Regenerate the private URL key used to construct a user's personal iCal calendar feed URLs\n(`http_cal_url` and `web_cal_url`). The old key is immediately invalidated; callers should\nupdate any stored feed subscriptions with the new key.\n\nA user may only regenerate their own key. Account admins may regenerate on behalf of any user.\n\nThe calendar feed URLs act as bearer credentials: anyone with the URL can read that user's\non-call calendar without further authentication. Rotate the key here whenever a URL may\nhave been exposed (for example, if it was shared outside the intended audience or if an\nadmin with `can_update_user` retrieved it via `GET /users/{id}?include[]=calendar_urls`).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and\nother data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      responses: {
        '200': {
          description: "The user's new private URL key.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    private_url_key: Schema.String.annotate({
                      description: 'The newly generated private URL key for calendar feed URLs.',
                    }),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: { private_url_key: 'ABCDEFGHIJKLMNOP' },
                },
              },
            },
          },
        },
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
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      tags: ['Users'],
      operationId: 'getCurrentUser',
      description:
        'Get details about the current user.\n\nThis endpoint can only be used with a [user-level API key](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or a key generated through an OAuth flow. This will not work if the request is made with an account-level access token.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n',
      summary: 'Get the current user',
      responses: {
        '200': {
          description: 'The requesting user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ user: UserSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    user: {
                      id: 'PXPGF42',
                      type: 'user',
                      summary: 'Earline Greenholt',
                      self: 'https://api.pagerduty.com/users/PXPGF42',
                      html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      name: 'Earline Greenholt',
                      email: '125.greenholt.earline@graham.name',
                      time_zone: 'America/Lima',
                      color: 'green',
                      role: 'admin',
                      avatar_url: 'https://pd-static-assets.pagerduty.com/users/blank-avatar.png',
                      description: null,
                      invitation_sent: false,
                      job_title: 'Director of Engineering',
                      created_via_sso: 'true,',
                      contact_methods: [
                        {
                          id: 'PTDVERC',
                          type: 'email_contact_method_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/contact_methods/PTDVERC',
                          html_url: null,
                        },
                      ],
                      notification_rules: [
                        {
                          id: 'P8GRWKK',
                          type: 'assignment_notification_rule_reference',
                          summary: 'Default',
                          self: 'https://api.pagerduty.com/users/PXPGF42/notification_rules/PTDVERC',
                          html_url: null,
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'contact_methods',
              'notification_rules',
              'teams',
              'subdomains',
              'calendar_urls',
            ]),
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
