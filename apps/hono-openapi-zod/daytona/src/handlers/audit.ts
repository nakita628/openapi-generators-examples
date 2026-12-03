import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PaginatedAuditLogsSchema } from '../components'

export const auditHandler = new Hono().get(
  '/audit/organizations/:organizationId',
  describeRoute({
    operationId: 'getOrganizationAuditLogs',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PaginatedAuditLogsSchema) } },
        description: 'Paginated list of organization audit logs',
      },
    },
    security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    summary: 'Get audit logs for organization',
    tags: ['audit'],
  }),
  validator('param', z.object({ organizationId: z.string() })),
  validator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
