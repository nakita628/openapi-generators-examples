import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProblemResponseSchema, RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'List all roles available.',
      operationId: 'roles_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(RoleSchema).array()) } },
          description: 'List of: A role for a contact',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
      },
      tags: ['roles'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'contact?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    describeRoute({
      description: 'Get a single `Role`.',
      operationId: 'roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'A role for a contact',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
      },
      tags: ['roles'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
