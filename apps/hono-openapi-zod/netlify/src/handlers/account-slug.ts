import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(SiteSchema)) } },
        },
        default: ErrorResponse,
      },
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    }),
    validator('param', z.object({ account_slug: z.string() })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ account_slug: z.string() })),
    validator('query', z.object({ configure_dns: z.stringbool().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(MemberSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ account_slug: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(MemberSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ account_slug: z.string() })),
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
    validator('param', z.object({ account_slug: z.string(), member_id: z.string() })),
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
    validator('param', z.object({ account_slug: z.string(), member_id: z.string() })),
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
    validator('param', z.object({ account_slug: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
