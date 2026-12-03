import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ProblemDetailsSchema, AccountResponseSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    operationId: 'PortalAPI.AccountController.show',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountResponseSchema)),
          },
        },
        description: 'AccountResponse',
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
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Forbidden',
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
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Too Many Requests',
      },
    },
    summary: 'Show Account',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
