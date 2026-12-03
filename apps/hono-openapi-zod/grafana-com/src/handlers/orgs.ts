import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(GetOrgBilledUsage200ResponseSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: "Retrieve an org's billed usage for a specific month",
      tags: ['orgs'],
    }),
    validator('param', z.object({ orgSlugOrId: z.string() })),
    validator(
      'query',
      z.object({
        month: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.literal('csv').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    describeRoute({
      operationId: 'getOrgBilledUsageHistory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgBilledUsageHistorySchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: "Retrieve an org's billed usage items for the last 12 months",
      tags: ['orgs'],
    }),
    validator('param', z.object({ orgSlugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    describeRoute({
      operationId: 'getOrgInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetInstances200ResponseSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get the list of instances belonging to the org',
      tags: ['orgs'],
    }),
    validator('param', z.object({ orgSlug: z.string() })),
    validator(
      'query',
      z.object({
        cluster: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        nameIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        plan: z
          .enum([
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
          ])
          .exactOptional(),
        planIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        planNot: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        url: z.string().exactOptional(),
        urlIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId',
    describeRoute({
      operationId: 'getOrg',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiOrgPublicSchema) } },
          description: 'OK',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string() })),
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
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    describeRoute({
      operationId: 'getOrgMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrgMemberListResponseSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string() })),
    validator(
      'query',
      z.object({
        billing: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        privacyIn: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    describeRoute({
      operationId: 'postOrgMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedOrgMembershipSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
    validator('json', PostOrgMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'getOrgMember',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedOrgMembershipSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'postOrgMember',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedOrgMembershipSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
    validator('json', PostOrgMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    describeRoute({
      operationId: 'deleteOrgMember',
      responses: {
        '200': { description: 'OK' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    describeRoute({
      operationId: 'getOrgSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiOrgSettingsSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get org settings',
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    describeRoute({
      operationId: 'updateOrgSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiOrgSettingsSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update org settings',
      tags: ['orgs'],
    }),
    validator('param', z.object({ slugOrId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
    validator('json', UpdateOrgSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
