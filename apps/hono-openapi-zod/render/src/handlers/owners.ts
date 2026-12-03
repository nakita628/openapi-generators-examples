import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuditLogWithCursorSchema,
  OwnerSchema,
  TeamMemberSchema,
  TeamMembersSchema,
  TeamMemberRoleSchema,
  OwnerWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _409ConflictResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const ownersHandler = new Hono()
  .delete(
    '/owners/:ownerId/members/:userId',
    describeRoute({
      summary: 'Remove workspace member',
      description: 'Remove a user from the specified workspace.\n',
      operationId: 'remove-workspace-member',
      tags: ['Workspaces'],
      responses: {
        '204': { description: 'No Content' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owners/:ownerId/members/:userId',
    describeRoute({
      summary: 'Update workspace member role',
      description: 'Update the role of an existing workspace member.\n',
      operationId: 'update-workspace-member',
      tags: ['Workspaces'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(TeamMemberSchema),
              example: {
                userId: 'usr-0r1b2c3d4e5f6g7h8i9',
                name: 'Jane Doe',
                email: 'jane.doe@example.com',
                status: 'active',
                role: 'ADMIN',
                mfaEnabled: true,
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      }),
    ),
    validator('json', z.object({ role: TeamMemberRoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners',
    describeRoute({
      summary: 'List workspaces',
      description:
        'List the workspaces that your API key has access to, optionally filtered by name or owner email address.\n',
      operationId: 'list-owners',
      tags: ['Workspaces'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(OwnerWithCursorSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        email: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners/:ownerId',
    describeRoute({
      summary: 'Retrieve workspace',
      description:
        "Retrieve the workspace with the provided ID.\n\nWorkspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this endpoint returns the user's default workspace.\n",
      operationId: 'retrieve-owner',
      tags: ['Workspaces'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(OwnerSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners/:ownerId/members',
    describeRoute({
      summary: 'List workspace members',
      description: 'Retrieves the list of users belonging to the workspace with the provided ID.\n',
      operationId: 'retrieve-owner-members',
      tags: ['Workspaces'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TeamMembersSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owners/:ownerId/audit-logs',
    describeRoute({
      summary: 'List workspace audit logs',
      description:
        'Retrieve audit logs for a specific workspace with optional filtering and pagination.\n',
      operationId: 'list-owner-audit-logs',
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
    validator('param', z.object({ ownerId: z.string() })),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
