import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthenticationTokenSchema,
  CustomerJWTSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const authenticationTokensHandler = new Hono()
  .get(
    '/authentication-tokens',
    describeRoute({
      description: 'Retrieve a list of auth tokens.\n',
      operationId: 'GetAuthenticationTokenCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AuthenticationTokenSchema)) } },
          description: 'A list of auth tokens was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of auth tokens',
      tags: ['Customer Authentication'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication-tokens',
    describeRoute({
      description: 'Login a customer.\n',
      operationId: 'PostAuthenticationToken',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AuthenticationTokenSchema) } },
          description: 'Login successful.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
      summary: 'Login',
      tags: ['Customer Authentication'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', AuthenticationTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication-tokens/:token',
    describeRoute({
      description: 'Verify an authentication token.\n',
      operationId: 'GetAuthenticationTokenVerification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticationTokenSchema) } },
          description: 'Authentication Token was verified.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
      summary: 'Verify',
      tags: ['Customer Authentication'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication-tokens/:token',
    describeRoute({
      description: 'Logout a customer.\n',
      operationId: 'DeleteAuthenticationToken',
      responses: {
        '204': {
          description: 'Customer was logged out.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
      summary: 'Logout a customer',
      tags: ['Customer Authentication'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication-tokens/:token/exchange',
    describeRoute({
      description:
        'Exchange Authentication Token for JWT.\n\nIt will also invalidate an Authentication Token by default (so it can only be exchanged once).\n',
      operationId: 'PostAuthenticationTokenExchange',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomerJWTSchema) } },
          description: 'Authentication Token exchanged for JWT.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
      summary: 'Exchange',
      tags: ['Customer Authentication'],
    }),
    validator('param', z.object({ token: z.string() })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', CustomerJWTSchema),
    (c) => { throw new Error('Not implemented') },
  )
