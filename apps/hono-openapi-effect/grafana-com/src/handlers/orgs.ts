import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorServiceUnavailableSchema,
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    describeRoute({
      operationId: 'getOrgBilledUsage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetOrgBilledUsage200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: "Retrieve an org's billed usage for a specific month",
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          format: Schema.optionalKey(Schema.Literal('csv')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    describeRoute({
      operationId: 'getOrgBilledUsageHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrgBilledUsageHistorySchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: "Retrieve an org's billed usage items for the last 12 months",
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    describeRoute({
      operationId: 'getOrgInstances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetInstances200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get the list of instances belonging to the org',
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgSlug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          id: Schema.optionalKey(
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
          idIn: Schema.optionalKey(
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
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          nameIn: Schema.optionalKey(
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
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'id',
              'name',
              'version',
              'createdAt',
              'runningVersion',
              'billingActiveUsers',
              'billingGrafanaActiveUsers',
              'billingOnCallActiveUsers',
              'currentActiveUsers',
              'currentActiveAdminUsers',
              'currentActiveEditorUsers',
              'currentActiveViewerUsers',
            ]),
          ),
          plan: Schema.optionalKey(
            Schema.Literals([
              'free',
              'free-trial',
              'gcloud',
              'enterprise',
              'advanced',
              'payg',
              'fedramp',
              'trial',
              'logsdemo',
              'starter',
              'starter-prom',
              'basic',
              'basic-prom',
              'bundled',
              'fog',
            ]),
          ),
          planIn: Schema.optionalKey(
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
                    'free',
                    'free-trial',
                    'gcloud',
                    'enterprise',
                    'advanced',
                    'payg',
                    'fedramp',
                    'trial',
                    'logsdemo',
                    'starter',
                    'starter-prom',
                    'basic',
                    'basic-prom',
                    'bundled',
                    'fog',
                  ]),
                ),
              ),
            ),
          ),
          planNot: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(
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
          url: Schema.optionalKey(Schema.String),
          urlIn: Schema.optionalKey(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId',
    describeRoute({
      operationId: 'getOrg',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedApiOrgPublicSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/check-visibility',
    describeRoute({
      description: 'Check visibility of the org',
      operationId: 'checkOrgVisibility',
      responses: {
        '200': { description: 'OK' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    describeRoute({
      operationId: 'getOrgMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrgMemberListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          privacy: Schema.optionalKey(Schema.String),
          privacyIn: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    describeRoute({
      operationId: 'postOrgMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedOrgMembershipSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PostOrgMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'getOrgMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedOrgMembershipSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'postOrgMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedOrgMembershipSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PostOrgMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'deleteOrgMember',
      responses: {
        '200': { description: 'OK' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    describeRoute({
      operationId: 'getOrgSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedApiOrgSettingsSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get org settings',
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    describeRoute({
      operationId: 'updateOrgSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormattedApiOrgSettingsSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorForbiddenSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)),
            },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update org settings',
      tags: ['orgs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOrgSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
