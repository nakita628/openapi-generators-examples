import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { X509AuthProviderResponseSchema, ProblemDetailsSchema } from '../components'

export const x509AuthProviderHandler = new Hono().get(
  '/x509_auth_provider',
  describeRoute({
    operationId: 'PortalAPI.X509AuthProviderController.show',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(X509AuthProviderResponseSchema) } },
        description: 'X.509 Auth Provider Response',
      },
      '400': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'The request could not be processed.',
              status: 400,
              title: 'Bad Request',
              type: 'about:blank',
            },
            schema: resolver(ProblemDetailsSchema),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'Authentication credentials were missing or invalid.',
              status: 401,
              title: 'Unauthorized',
              type: 'about:blank',
            },
            schema: resolver(ProblemDetailsSchema),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'You do not have permission to perform this action.',
              status: 403,
              title: 'Forbidden',
              type: 'about:blank',
            },
            schema: resolver(ProblemDetailsSchema),
          },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'The requested resource could not be found.',
              status: 404,
              title: 'Not Found',
              type: 'about:blank',
            },
            schema: resolver(ProblemDetailsSchema),
          },
        },
        description: 'Not Found',
      },
      '429': {
        content: {
          'application/problem+json': {
            example: {
              detail:
                'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
              status: 429,
              title: 'Too Many Requests',
              type: 'about:blank',
            },
            schema: resolver(ProblemDetailsSchema),
          },
        },
        description: 'Too Many Requests',
      },
    },
    summary: 'Show X.509 Auth Provider',
    tags: ['X.509 Auth Providers'],
  }),
  (c) => { throw new Error('Not implemented') },
)
