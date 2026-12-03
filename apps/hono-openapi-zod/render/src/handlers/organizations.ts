import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuditLogWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const organizationsHandler = new Hono().get(
  '/organizations/:orgId/audit-logs',
  describeRoute({
    summary: 'List organization audit logs',
    description:
      'Retrieve audit logs for a specific organization with optional filtering and pagination.\n',
    operationId: 'list-organization-audit-logs',
    tags: ['Audit Logs'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(z.array(AuditLogWithCursorSchema)) } },
      },
      '400': _400BadRequestResponse,
      '401': _401UnauthorizedResponse,
      '403': _403ForbiddenResponse,
      '404': _404NotFoundResponse,
      '406': _406NotAcceptableResponse,
      '410': _410GoneResponse,
      '429': _429RateLimitResponse,
      '500': _500InternalServerErrorResponse,
      '503': _503ServiceUnavailableResponse,
    },
  }),
  validator('param', z.object({ orgId: z.string() })),
  validator(
    'query',
    z.object({
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T00:00:00Z'] })
        .exactOptional(),
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-12-31T23:59:59Z'] })
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
