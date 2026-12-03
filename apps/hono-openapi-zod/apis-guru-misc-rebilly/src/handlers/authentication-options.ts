import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthenticationOptionsSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const authenticationOptionsHandler = new Hono()
  .get(
    '/authentication-options',
    describeRoute({
      description: 'Read current authentication options.\n',
      operationId: 'GetAuthenticationOption',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AuthenticationOptionsSchema)) },
          },
          description: 'Current authentication options was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Read current authentication options',
      tags: ['Customer Authentication'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication-options',
    describeRoute({
      description: 'Change options.\n',
      operationId: 'PutAuthenticationOption',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthenticationOptionsSchema) } },
          description: 'Authentication Options were updated.',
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
      summary: 'Change authentication options',
      tags: ['Customer Authentication'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', AuthenticationOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
