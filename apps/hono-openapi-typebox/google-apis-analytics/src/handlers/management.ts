import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSummariesSchema,
  AccountsSchema,
  AnalyticsDataimportDeleteUploadDataRequestSchema,
  CustomDataSourcesSchema,
  CustomDimensionSchema,
  CustomDimensionsSchema,
  CustomMetricSchema,
  CustomMetricsSchema,
  EntityAdWordsLinkSchema,
  EntityAdWordsLinksSchema,
  EntityUserLinkSchema,
  EntityUserLinksSchema,
  ExperimentSchema,
  ExperimentsSchema,
  FilterSchema,
  FiltersSchema,
  GoalSchema,
  GoalsSchema,
  HashClientIdRequestSchema,
  HashClientIdResponseSchema,
  ProfileSchema,
  ProfileFilterLinkSchema,
  ProfileFilterLinksSchema,
  ProfilesSchema,
  RemarketingAudienceSchema,
  RemarketingAudiencesSchema,
  SegmentsSchema,
  UnsampledReportSchema,
  UnsampledReportsSchema,
  UploadSchema,
  UploadsSchema,
  WebpropertiesSchema,
  WebpropertySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const managementHandler = new Hono()
  .get(
    '/management/accountSummaries',
    describeRoute({
      description:
        'Lists account summaries (lightweight tree comprised of accounts/properties/profiles) to which the user has access.',
      operationId: 'analytics.management.accountSummaries.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountSummariesSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts',
    describeRoute({
      description: 'Lists all accounts to which the user has access.',
      operationId: 'analytics.management.accounts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/entityUserLinks',
    describeRoute({
      description: 'Lists account-user links for a given account.',
      operationId: 'analytics.management.accountUserLinks.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinksSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/entityUserLinks',
    describeRoute({
      description: 'Adds a new user to the given account.',
      operationId: 'analytics.management.accountUserLinks.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityUserLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/entityUserLinks/:linkId',
    describeRoute({
      description: 'Updates permissions for an existing user on the given account.',
      operationId: 'analytics.management.accountUserLinks.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), linkId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityUserLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/entityUserLinks/:linkId',
    describeRoute({
      description: 'Removes a user from the given account.',
      operationId: 'analytics.management.accountUserLinks.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), linkId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/filters',
    describeRoute({
      description: 'Lists all filters for an account',
      operationId: 'analytics.management.filters.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FiltersSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/filters',
    describeRoute({
      description: 'Create a new filter.',
      operationId: 'analytics.management.filters.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FilterSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/filters/:filterId',
    describeRoute({
      description: 'Returns filters to which the user has access.',
      operationId: 'analytics.management.filters.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FilterSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), filterId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/filters/:filterId',
    describeRoute({
      description: 'Updates an existing filter.',
      operationId: 'analytics.management.filters.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FilterSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), filterId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/filters/:filterId',
    describeRoute({
      description: 'Delete a filter.',
      operationId: 'analytics.management.filters.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FilterSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), filterId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/filters/:filterId',
    describeRoute({
      description: 'Updates an existing filter. This method supports patch semantics.',
      operationId: 'analytics.management.filters.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FilterSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), filterId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties',
    describeRoute({
      description: 'Lists web properties to which the user has access.',
      operationId: 'analytics.management.webproperties.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebpropertiesSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties',
    describeRoute({
      description:
        'Create a new property if the account has fewer than 20 properties. Web properties are visible in the Google Analytics interface only if they have at least one profile.',
      operationId: 'analytics.management.webproperties.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebpropertySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebpropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    describeRoute({
      description: 'Gets a web property to which the user has access.',
      operationId: 'analytics.management.webproperties.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebpropertySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    describeRoute({
      description: 'Updates an existing web property.',
      operationId: 'analytics.management.webproperties.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebpropertySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebpropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    describeRoute({
      description: 'Updates an existing web property. This method supports patch semantics.',
      operationId: 'analytics.management.webproperties.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebpropertySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebpropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources',
    describeRoute({
      description: 'List custom data sources to which the user has access.',
      operationId: 'analytics.management.customDataSources.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDataSourcesSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/deleteUploadData',
    describeRoute({
      description: 'Delete data associated with a previous upload.',
      operationId: 'analytics.management.uploads.deleteUploadData',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnalyticsDataimportDeleteUploadDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads',
    describeRoute({
      description: 'List uploads to which the user has access.',
      operationId: 'analytics.management.uploads.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UploadsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads',
    describeRoute({
      description: 'Upload data for a custom data source.',
      operationId: 'analytics.management.uploads.uploadData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UploadSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDataSourceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads/:uploadId',
    describeRoute({
      description: 'List uploads to which the user has access.',
      operationId: 'analytics.management.uploads.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UploadSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDataSourceId: Type.String(),
          uploadId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions',
    describeRoute({
      description: 'Lists custom dimensions to which the user has access.',
      operationId: 'analytics.management.customDimensions.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDimensionsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions',
    describeRoute({
      description: 'Create a new custom dimension.',
      operationId: 'analytics.management.customDimensions.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDimensionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomDimensionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    describeRoute({
      description: 'Get a custom dimension to which the user has access.',
      operationId: 'analytics.management.customDimensions.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDimensionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDimensionId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    describeRoute({
      description: 'Updates an existing custom dimension.',
      operationId: 'analytics.management.customDimensions.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDimensionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDimensionId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          ignoreCustomDataSourceLinks: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CustomDimensionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    describeRoute({
      description: 'Updates an existing custom dimension. This method supports patch semantics.',
      operationId: 'analytics.management.customDimensions.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDimensionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customDimensionId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          ignoreCustomDataSourceLinks: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CustomDimensionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics',
    describeRoute({
      description: 'Lists custom metrics to which the user has access.',
      operationId: 'analytics.management.customMetrics.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomMetricsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics',
    describeRoute({
      description: 'Create a new custom metric.',
      operationId: 'analytics.management.customMetrics.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomMetricSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomMetricSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    describeRoute({
      description: 'Get a custom metric to which the user has access.',
      operationId: 'analytics.management.customMetrics.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomMetricSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customMetricId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    describeRoute({
      description: 'Updates an existing custom metric.',
      operationId: 'analytics.management.customMetrics.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomMetricSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customMetricId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          ignoreCustomDataSourceLinks: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CustomMetricSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    describeRoute({
      description: 'Updates an existing custom metric. This method supports patch semantics.',
      operationId: 'analytics.management.customMetrics.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomMetricSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          customMetricId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          ignoreCustomDataSourceLinks: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CustomMetricSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks',
    describeRoute({
      description: 'Lists webProperty-Google Ads links for a given web property.',
      operationId: 'analytics.management.webPropertyAdWordsLinks.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityAdWordsLinksSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks',
    describeRoute({
      description: 'Creates a webProperty-Google Ads link.',
      operationId: 'analytics.management.webPropertyAdWordsLinks.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityAdWordsLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityAdWordsLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    describeRoute({
      description: 'Returns a web property-Google Ads link to which the user has access.',
      operationId: 'analytics.management.webPropertyAdWordsLinks.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityAdWordsLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          webPropertyAdWordsLinkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    describeRoute({
      description: 'Updates an existing webProperty-Google Ads link.',
      operationId: 'analytics.management.webPropertyAdWordsLinks.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityAdWordsLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          webPropertyAdWordsLinkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityAdWordsLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    describeRoute({
      description: 'Deletes a web property-Google Ads link.',
      operationId: 'analytics.management.webPropertyAdWordsLinks.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          webPropertyAdWordsLinkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    describeRoute({
      description:
        'Updates an existing webProperty-Google Ads link. This method supports patch semantics.',
      operationId: 'analytics.management.webPropertyAdWordsLinks.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityAdWordsLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          webPropertyAdWordsLinkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityAdWordsLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks',
    describeRoute({
      description: 'Lists webProperty-user links for a given web property.',
      operationId: 'analytics.management.webpropertyUserLinks.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinksSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks',
    describeRoute({
      description: 'Adds a new user to the given web property.',
      operationId: 'analytics.management.webpropertyUserLinks.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityUserLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks/:linkId',
    describeRoute({
      description: 'Updates permissions for an existing user on the given web property.',
      operationId: 'analytics.management.webpropertyUserLinks.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityUserLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks/:linkId',
    describeRoute({
      description: 'Removes a user from the given web property.',
      operationId: 'analytics.management.webpropertyUserLinks.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles',
    describeRoute({
      description: 'Lists views (profiles) to which the user has access.',
      operationId: 'analytics.management.profiles.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProfilesSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles',
    describeRoute({
      description: 'Create a new view (profile).',
      operationId: 'analytics.management.profiles.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProfileSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    describeRoute({
      description: 'Gets a view (profile) to which the user has access.',
      operationId: 'analytics.management.profiles.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProfileSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    describeRoute({
      description: 'Updates an existing view (profile).',
      operationId: 'analytics.management.profiles.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProfileSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    describeRoute({
      description: 'Deletes a view (profile).',
      operationId: 'analytics.management.profiles.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    describeRoute({
      description: 'Updates an existing view (profile). This method supports patch semantics.',
      operationId: 'analytics.management.profiles.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProfileSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks',
    describeRoute({
      description: 'Lists profile-user links for a given view (profile).',
      operationId: 'analytics.management.profileUserLinks.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinksSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks',
    describeRoute({
      description: 'Adds a new user to the given view (profile).',
      operationId: 'analytics.management.profileUserLinks.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityUserLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks/:linkId',
    describeRoute({
      description: 'Updates permissions for an existing user on the given view (profile).',
      operationId: 'analytics.management.profileUserLinks.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntityUserLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntityUserLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks/:linkId',
    describeRoute({
      description: 'Removes a user from the given view (profile).',
      operationId: 'analytics.management.profileUserLinks.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments',
    describeRoute({
      description: 'Lists experiments to which the user has access.',
      operationId: 'analytics.management.experiments.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExperimentsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments',
    describeRoute({
      description: 'Create a new experiment.',
      operationId: 'analytics.management.experiments.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExperimentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExperimentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    describeRoute({
      description: 'Returns an experiment to which the user has access.',
      operationId: 'analytics.management.experiments.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExperimentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          experimentId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    describeRoute({
      description: 'Update an existing experiment.',
      operationId: 'analytics.management.experiments.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExperimentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          experimentId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExperimentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    describeRoute({
      description: 'Delete an experiment.',
      operationId: 'analytics.management.experiments.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          experimentId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    describeRoute({
      description: 'Update an existing experiment. This method supports patch semantics.',
      operationId: 'analytics.management.experiments.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExperimentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          experimentId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExperimentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals',
    describeRoute({
      description: 'Lists goals to which the user has access.',
      operationId: 'analytics.management.goals.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GoalsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals',
    describeRoute({
      description: 'Create a new goal.',
      operationId: 'analytics.management.goals.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GoalSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GoalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    describeRoute({
      description: 'Gets a goal to which the user has access.',
      operationId: 'analytics.management.goals.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GoalSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          goalId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    describeRoute({
      description: 'Updates an existing goal.',
      operationId: 'analytics.management.goals.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GoalSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          goalId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GoalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    describeRoute({
      description: 'Updates an existing goal. This method supports patch semantics.',
      operationId: 'analytics.management.goals.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GoalSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          goalId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GoalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks',
    describeRoute({
      description: 'Lists all profile filter links for a profile.',
      operationId: 'analytics.management.profileFilterLinks.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileFilterLinksSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks',
    describeRoute({
      description: 'Create a new profile filter link.',
      operationId: 'analytics.management.profileFilterLinks.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileFilterLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileFilterLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    describeRoute({
      description: 'Returns a single profile filter link.',
      operationId: 'analytics.management.profileFilterLinks.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileFilterLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    describeRoute({
      description: 'Update an existing profile filter link.',
      operationId: 'analytics.management.profileFilterLinks.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileFilterLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileFilterLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    describeRoute({
      description: 'Delete a profile filter link.',
      operationId: 'analytics.management.profileFilterLinks.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    describeRoute({
      description: 'Update an existing profile filter link. This method supports patch semantics.',
      operationId: 'analytics.management.profileFilterLinks.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileFilterLinkSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          linkId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfileFilterLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports',
    describeRoute({
      description: 'Lists unsampled reports to which the user has access.',
      operationId: 'analytics.management.unsampledReports.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnsampledReportsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports',
    describeRoute({
      description: 'Create a new unsampled report.',
      operationId: 'analytics.management.unsampledReports.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnsampledReportSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UnsampledReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports/:unsampledReportId',
    describeRoute({
      description: 'Returns a single unsampled report.',
      operationId: 'analytics.management.unsampledReports.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnsampledReportSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          unsampledReportId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports/:unsampledReportId',
    describeRoute({
      description: 'Deletes an unsampled report.',
      operationId: 'analytics.management.unsampledReports.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          profileId: Type.String(),
          unsampledReportId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences',
    describeRoute({
      description: 'Lists remarketing audiences to which the user has access.',
      operationId: 'analytics.management.remarketingAudience.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemarketingAudiencesSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences',
    describeRoute({
      description: 'Creates a new remarketing audience.',
      operationId: 'analytics.management.remarketingAudience.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingAudienceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), webPropertyId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingAudienceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    describeRoute({
      description: 'Gets a remarketing audience to which the user has access.',
      operationId: 'analytics.management.remarketingAudience.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingAudienceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          remarketingAudienceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    describeRoute({
      description: 'Updates an existing remarketing audience.',
      operationId: 'analytics.management.remarketingAudience.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingAudienceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          remarketingAudienceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingAudienceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    describeRoute({
      description: 'Delete a remarketing audience.',
      operationId: 'analytics.management.remarketingAudience.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          remarketingAudienceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    describeRoute({
      description:
        'Updates an existing remarketing audience. This method supports patch semantics.',
      operationId: 'analytics.management.remarketingAudience.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingAudienceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          webPropertyId: Type.String(),
          remarketingAudienceId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingAudienceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/management/clientId:hashClientId',
    describeRoute({
      description: 'Hashes the given Client ID.',
      operationId: 'analytics.management.clientId.hashClientId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HashClientIdResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(HashClientIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/management/segments',
    describeRoute({
      description: 'Lists segments to which the user has access.',
      operationId: 'analytics.management.segments.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SegmentsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json')),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'start-index': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
