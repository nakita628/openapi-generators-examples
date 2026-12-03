import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BoardFieldsSchema,
  ClaimableOrganizationsSchema,
  EnterpriseSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  MembershipSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
  ErrorSchema,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const enterprisesHandler = new Hono()
  .get(
    '/enterprises/:id',
    describeRoute({
      tags: [],
      summary: 'Get an Enterprise',
      description: 'Get an enterprise by its ID.',
      operationId: 'get-enterprises-id',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnterpriseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          member_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_sort: Schema.optionalKey(Schema.String),
          member_sortBy: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_sortOrder: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('id')),
          ),
          member_startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          member_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          organizations: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          organization_paid_accounts: Schema.String.check(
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
          organization_memberships: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/auditlog',
    describeRoute({
      tags: [],
      summary: 'Get auditlog data for an Enterprise',
      description:
        "Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog. An Enterprise admin token is required for this route. \n\n NOTE: For enterprises that have opted in to user management via AdminHub, the auditlog will will contain actions taken in AdminHub, but may not contain the source for those actions.",
      operationId: 'get-enterprises-id-auditlog',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EnterpriseAuditLogSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/admins',
    describeRoute({
      tags: [],
      summary: 'Get Enterprise admin Members',
      description: "Get an enterprise's admin members.",
      operationId: 'get-enterprises-id-admins',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnterpriseAdminSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName, userName')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/signupUrl',
    describeRoute({
      tags: [],
      summary: 'Get signupUrl for Enterprise',
      description: 'Get the signup URL for an enterprise.',
      operationId: 'get-enterprises-id-signupurl',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ signupUrl: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticate: Schema.String.check(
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
          confirmationAccepted: Schema.String.check(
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
          returnUrl: Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          tosAccepted: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/query',
    describeRoute({
      tags: [],
      summary: 'Get Users of an Enterprise',
      description:
        "Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated and will return 100 users at a time.",
      operationId: 'get-users-id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MembershipSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licensed: Schema.String.check(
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
          deactivated: Schema.String.check(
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
          collaborator: Schema.String.check(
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
          managed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          admin: Schema.String.check(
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
          activeSince: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          inactiveSince: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          cursor: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get Members of Enterprise',
      description: 'Get the members of an enterprise.',
      operationId: 'get-enterprises-id-members',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberSchema))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sort: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.NullOr(
            Schema.Literals(['ascending', 'descending', 'asc', 'desc']),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          startIndex: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9999),
              ),
          ),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/:idMember',
    describeRoute({
      tags: [],
      summary: 'Get a Member of Enterprise',
      description: 'Get a specific member of an enterprise by ID.',
      operationId: 'get-enterprises-id-members-idmember',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MemberSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/organization/:idOrganization',
    describeRoute({
      tags: [],
      summary: 'Get whether an organization can be transferred to an enterprise.',
      description: 'Get whether an organization can be transferred to an enterprise.',
      operationId: 'get-enterprises-id-transferrable-organization-idOrganization',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferrableOrganizationSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/bulk/:idOrganizations',
    describeRoute({
      tags: [],
      summary: 'Get a bulk list of organizations that can be transferred to an enterprise.',
      description:
        'Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations.',
      operationId: 'get-enterprises-id-transferrable-bulk-idOrganizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([TransferrableOrganizationSchema])),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(TrelloIDSchema),
                    name: Schema.optionalKey(Schema.String),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                    ),
                    dateLastActivity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                    ),
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                        boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                        attachmentRestrictions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Literals([
                                  'computer',
                                  'trello',
                                  'google-drive',
                                  'box',
                                  'onedrive',
                                  'link',
                                ]),
                              ),
                            ),
                          ),
                        ),
                        permissionLevel: Schema.optionalKey(
                          Schema.Literals([
                            'org',
                            'private',
                            'public',
                            'enterprise',
                            'domain',
                          ]).annotate({ jsonSchemaExamples: ['private'] }),
                        ),
                      }),
                    ),
                    idEnterprise: Schema.optionalKey(TrelloIDSchema),
                    offering: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({ jsonSchemaExamples: ['https://trello.com/w/<name>'] }),
                    ),
                    idBoards: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    memberships: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    premiumFeatures: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                  }),
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/$:id/enterpriseJoinRequest/bulk',
    describeRoute({
      tags: [],
      summary:
        'Decline enterpriseJoinRequests from one organization or a bulk list of organizations.',
      description:
        'Decline enterpriseJoinRequests from one organization or bulk amount of organizations',
      operationId: 'put-enterprises-id-enterpriseJoinRequest-bulk',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrganizations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(TrelloIDSchema),
                    name: Schema.optionalKey(Schema.String),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                    ),
                    dateLastActivity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                    ),
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                        boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                        attachmentRestrictions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Literals([
                                  'computer',
                                  'trello',
                                  'google-drive',
                                  'box',
                                  'onedrive',
                                  'link',
                                ]),
                              ),
                            ),
                          ),
                        ),
                        permissionLevel: Schema.optionalKey(
                          Schema.Literals([
                            'org',
                            'private',
                            'public',
                            'enterprise',
                            'domain',
                          ]).annotate({ jsonSchemaExamples: ['private'] }),
                        ),
                      }),
                    ),
                    idEnterprise: Schema.optionalKey(TrelloIDSchema),
                    offering: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({ jsonSchemaExamples: ['https://trello.com/w/<name>'] }),
                    ),
                    idBoards: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    memberships: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    premiumFeatures: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                  }),
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/claimableOrganizations',
    describeRoute({
      tags: [],
      summary: 'Get ClaimableOrganizations of an Enterprise',
      description:
        'Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on activeness/ inactiveness.',
      operationId: 'get-enterprises-id-claimableOrganizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClaimableOrganizationsSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected erorr',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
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
          name: Schema.optionalKey(Schema.String),
          activeSince: Schema.optionalKey(Schema.String),
          inactiveSince: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/pendingOrganizations',
    describeRoute({
      tags: [],
      summary: 'Get PendingOrganizations of an Enterprise',
      description: 'Get the Workspaces that are pending for the enterprise by ID.',
      operationId: 'get-enterprises-id-pendingOrganizations',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PendingOrganizationsSchema))),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected erorr',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activeSince: Schema.optionalKey(Schema.String),
          inactiveSince: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprises/:id/tokens',
    describeRoute({
      tags: [],
      summary: 'Create an auth Token for an Enterprise.',
      description: 'Create an auth Token for an Enterprise.',
      operationId: 'post-enterprises-id-tokens',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations',
    describeRoute({
      tags: [],
      summary: 'Get Organizations of an Enterprise',
      description: 'Get the organizations of an enterprise.',
      operationId: 'get-enterprises-id-organizations',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema))),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          startIndex: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(9999),
              ),
          ),
          count: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/organizations',
    describeRoute({
      tags: [],
      summary: 'Transfer an Organization to an Enterprise.',
      description:
        'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      operationId: 'put-enterprises-id-organizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Union([OrganizationSchema]))),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ idOrganization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/licensed',
    describeRoute({
      summary: "Update a Member's licensed status",
      description:
        "This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise. \n\n NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.",
      operationId: 'put-enterprises-id-members-idmember-licensed',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MemberSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/deactivated',
    describeRoute({
      tags: [],
      summary: 'Deactivate a Member of an Enterprise.',
      description:
        'Deactivate a Member of an Enterprise.\n\n NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.',
      operationId: 'enterprises-id-members-idMember-deactivated',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          board_fields: BoardFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/admins/:idMember',
    describeRoute({
      tags: [],
      summary: 'Update Member to be admin of Enterprise',
      description:
        'Make Member an admin of Enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      operationId: 'put-enterprises-id-admins-idmember',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/admins/:idMember',
    describeRoute({
      tags: [],
      summary: 'Remove a Member as admin from Enterprise.',
      description:
        'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      operationId: 'enterprises-id-organizations-idmember',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/organizations/:idOrg',
    describeRoute({
      tags: [],
      summary: 'Delete an Organization from an Enterprise.',
      description: 'Remove an organization from an enterprise.',
      operationId: 'delete-enterprises-id-organizations-idorg',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations/bulk/:idOrganizations',
    describeRoute({
      tags: [],
      summary: 'Bulk accept a set of organizations to an Enterprise.',
      description:
        'Accept an array of organizations to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      operationId: 'get-enterprises-id-organizations-bulk-idOrganizations',
      deprecated: false,
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(TrelloIDSchema),
                    name: Schema.optionalKey(Schema.String),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                    ),
                    dateLastActivity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                    ),
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                        boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                        attachmentRestrictions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Literals([
                                  'computer',
                                  'trello',
                                  'google-drive',
                                  'box',
                                  'onedrive',
                                  'link',
                                ]),
                              ),
                            ),
                          ),
                        ),
                        permissionLevel: Schema.optionalKey(
                          Schema.Literals([
                            'org',
                            'private',
                            'public',
                            'enterprise',
                            'domain',
                          ]).annotate({ jsonSchemaExamples: ['private'] }),
                        ),
                      }),
                    ),
                    idEnterprise: Schema.optionalKey(TrelloIDSchema),
                    offering: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({ jsonSchemaExamples: ['https://trello.com/w/<name>'] }),
                    ),
                    idBoards: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    memberships: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    premiumFeatures: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                  }),
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
