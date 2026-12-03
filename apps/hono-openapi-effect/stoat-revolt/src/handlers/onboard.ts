import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, UserSchema, DataHelloSchema, DataOnboardSchema } from '../components'

export const onboardHandler = new Hono()
  .get(
    '/onboard/hello',
    describeRoute({
      tags: ['Onboarding'],
      summary: 'Check Onboarding Status',
      description:
        "This will tell you whether the current account requires onboarding or whether you can continue to send requests as usual. You may skip calling this if you're restoring an existing session.",
      operationId: 'hello_hello',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DataHelloSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/onboard/complete',
    describeRoute({
      tags: ['Onboarding'],
      summary: 'Complete Onboarding',
      description:
        'This sets a new username, completes onboarding and allows a user to start using Revolt.',
      operationId: 'complete_complete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DataOnboardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
