import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SiteSchema,
  SiteSetupSchema,
  MemberSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
  ErrorResponse,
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

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    describeRoute({
      operationId: 'listSitesForAccount',
      summary: "List a team's sites",
      tags: ['site'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SiteSchema))) },
          },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_slug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/sites',
    describeRoute({
      operationId: 'createSiteInTeam',
      summary: 'Create a site in a team',
      tags: ['site'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_slug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          configure_dns: Type.Optional(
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
    validator('json', toStandardSchemaV1(SiteSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members',
    describeRoute({
      operationId: 'listMembersForAccount',
      summary: "List a team's members",
      tags: ['member'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MemberSchema))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/members',
    describeRoute({
      operationId: 'addMemberToAccount',
      summary: 'Add a member to a team',
      tags: ['member'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MemberSchema))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account_slug: Type.String() }))),
    validator('json', toStandardSchemaV1(AccountAddMemberSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members/:member_id',
    describeRoute({
      operationId: 'getAccountMember',
      summary: 'Get a team member',
      tags: ['member'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_slug: Type.String(), member_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:account_slug/members/:member_id',
    describeRoute({
      operationId: 'updateAccountMember',
      summary: 'Update a team member',
      tags: ['member'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_slug: Type.String(), member_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AccountUpdateMemberSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:account_slug/members/:member_id',
    describeRoute({
      operationId: 'removeAccountMember',
      summary: 'Remove a team member',
      tags: ['member'],
      responses: { '204': { description: 'Not Content' }, default: ErrorResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account_slug: Type.String(), member_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
