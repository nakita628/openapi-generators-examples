import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PortSchema, ProblemResponseSchema } from '../components'

export const portsHandler = new Hono()
  .get(
    '/ports',
    describeRoute({
      description: 'List all ports.',
      operationId: 'ports_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PortSchema).array()) } },
          description: 'List of: Port',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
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
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['ports'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': 'string',
        'state__is_not?': 'string',
        'media_type?': 'string',
        'pop?': 'string',
        'name?': 'string',
        'external_ref?': 'string',
        'device?': 'string',
        'speed?': 'string',
        'connection?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id',
    describeRoute({
      description: 'Retrieve a port.',
      operationId: 'ports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PortSchema) } },
          description: 'Port',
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
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['ports'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
