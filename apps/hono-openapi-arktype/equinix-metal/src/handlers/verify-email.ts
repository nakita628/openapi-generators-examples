import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, VerifyEmailSchema } from '../components'

export const verifyEmailHandler = new Hono()
  .put(
    '/verify-email',
    describeRoute({
      description: 'Consumes an email verification token and verifies the user associated with it.',
      operationId: 'consumeVerificationRequest',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Verify a user using an email verification token',
      tags: ['UserVerificationTokens'],
    }),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', VerifyEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify-email',
    describeRoute({
      description: 'Creates an email verification request',
      operationId: 'createValidationRequest',
      responses: {
        '201': { description: 'created' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an email verification request',
      tags: ['UserVerificationTokens'],
    }),
    validator(
      'query',
      type({
        login: 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
