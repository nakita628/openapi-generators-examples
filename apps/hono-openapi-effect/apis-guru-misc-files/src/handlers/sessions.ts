import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SessionEntitySchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    describeRoute({
      description: 'Create user session (log in)',
      operationId: 'PostSessions',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionEntitySchema)),
            },
          },
          description: 'The Sessions object.',
          'x-ms-summary': 'The Sessions object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create user session (log in)',
      tags: ['sessions'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          otp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If this user has a 2FA device, provide its OTP or code here.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          partial_session_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier for a partially-completed login' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password for sign in',
              jsonSchemaExamples: ['password'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username to sign in as',
              jsonSchemaExamples: ['username'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions',
    describeRoute({
      description: 'Delete user session (log out)',
      operationId: 'DeleteSessions',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete user session (log out)',
      tags: ['sessions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
