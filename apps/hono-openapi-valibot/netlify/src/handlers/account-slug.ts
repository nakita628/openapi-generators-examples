import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(SiteSchema)) } },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator('param', v.object({ account_slug: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
    }),
    validator('param', v.object({ account_slug: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          configure_dns: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(MemberSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_slug: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(MemberSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ account_slug: v.string() })),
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
    validator('param', v.object({ account_slug: v.string(), member_id: v.string() })),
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
    validator('param', v.object({ account_slug: v.string(), member_id: v.string() })),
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
    validator('param', v.object({ account_slug: v.string(), member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
