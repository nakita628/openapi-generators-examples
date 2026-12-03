import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GrantListSchema,
  LogoutResponseSchema,
  CredentialsRequestSchema,
  GrantCreatedSchema,
  PasswordChangeRequestSchema,
  InternalErrorResponse,
  UnauthorizedResponse,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  PayloadTooLargeResponse,
  TooManyRequestsResponse,
  ConflictResponse,
} from '../components'

export const authHandler = new Hono()
  .get(
    '/auth/grants',
    describeRoute({
      operationId: 'listGrants',
      tags: ['auth'],
      summary: 'List my grants',
      description:
        "The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.",
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A page of grants.',
          content: { 'application/json': { schema: resolver(GrantListSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/grants/:id',
    describeRoute({
      operationId: 'revokeGrant',
      tags: ['auth'],
      summary: 'Revoke one of my grants',
      description:
        "Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.",
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'Revoked.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      operationId: 'logout',
      tags: ['auth'],
      summary: 'Log out',
      description:
        'Revokes the grant that made this request. Needs no scope, so any grant can end itself.',
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Logged out.',
          content: { 'application/json': { schema: resolver(LogoutResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login',
    describeRoute({
      operationId: 'login',
      tags: ['auth'],
      summary: 'Log in with a password',
      description:
        'Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.',
      security: [],
      responses: {
        '200': {
          description: 'The new grant.',
          headers: { 'Cache-Control': { $ref: '#/components/headers/CacheControlNoStore' } },
          content: { 'application/json': { schema: resolver(GrantCreatedSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', CredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/setup',
    describeRoute({
      operationId: 'setupFirstAdmin',
      tags: ['auth'],
      summary: 'Create the first admin',
      description:
        'Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.',
      security: [],
      responses: {
        '201': {
          description: 'The admin was created.',
          headers: { 'Cache-Control': { $ref: '#/components/headers/CacheControlNoStore' } },
          content: { 'application/json': { schema: resolver(GrantCreatedSchema) } },
        },
        '400': BadRequestResponse,
        '409': ConflictResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', CredentialsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password',
    describeRoute({
      operationId: 'changePassword',
      tags: ['auth'],
      summary: 'Change my password',
      description:
        "Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.",
      security: [{ bearerAuth: [] }],
      responses: {
        '204': { description: 'Password changed.' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '413': PayloadTooLargeResponse,
        '429': TooManyRequestsResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', PasswordChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
