import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NetworkFeatureSchema, ProblemResponseSchema } from '../components'

export const networkFeaturesHandler = new Hono()
  .get(
    '/network-features',
    describeRoute({
      description: 'List available network features.',
      operationId: 'network_features_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NetworkFeatureSchema).array()) } },
          description: 'List of: Polymorphic Network Feature',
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
      tags: ['network-features'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': "'route_server'",
        'required?': 'string',
        'network_service?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-features/:id',
    describeRoute({
      description: "Get a single network feature by it's id.",
      operationId: 'network_features_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NetworkFeatureSchema) } },
          description: 'Polymorphic Network Feature',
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
      tags: ['network-features'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
