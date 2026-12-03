import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SiteSchema,
  SiteSetupSchema,
  MemberSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
  ErrorResponse,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SiteSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt32()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteSchema)) },
          },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_dns: Schema.optionalKey(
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SiteSetupSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountAddMemberSetupSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MemberSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MemberSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountUpdateMemberSetupSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
