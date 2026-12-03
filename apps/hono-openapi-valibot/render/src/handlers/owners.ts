import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ownerId: v.string(),
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
          v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        ),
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
      v.object({
        ownerId: v.string(),
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
          v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        ),
      }),
    ),
    validator('json', v.object({ role: TeamMemberRoleSchema })),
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
          content: { 'application/json': { schema: resolver(v.array(OwnerWithCursorSchema)) } },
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
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
    validator('param', v.object({ ownerId: v.string() })),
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
    validator('param', v.object({ ownerId: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(AuditLogWithCursorSchema)) } },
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
    validator('param', v.object({ ownerId: v.string() })),
    validator(
      'query',
      v.object({
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
