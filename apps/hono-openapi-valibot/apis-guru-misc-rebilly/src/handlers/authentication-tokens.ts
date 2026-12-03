import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(AuthenticationTokenSchema)) } },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ token: v.string() })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ token: v.string() })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ token: v.string() })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', CustomerJWTSchema),
    (c) => { throw new Error('Not implemented') },
  )
