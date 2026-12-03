import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(SiteSchema).array()) } },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator('param', type({ account_slug: 'string' })),
    validator(
      'query',
      type({
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
    }),
    validator('param', type({ account_slug: 'string' })),
    validator(
      'query',
      type({
        'configure_dns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', SiteSetupSchema),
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
          content: { 'application/json': { schema: resolver(type(MemberSchema).array()) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ account_slug: 'string' })),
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
          content: { 'application/json': { schema: resolver(type(MemberSchema).array()) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ account_slug: 'string' })),
    validator('json', AccountAddMemberSetupSchema),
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
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ account_slug: 'string', member_id: 'string' })),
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
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ account_slug: 'string', member_id: 'string' })),
    validator('json', AccountUpdateMemberSetupSchema),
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
    validator('param', type({ account_slug: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
