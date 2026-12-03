import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  ServerErrorResponse,
} from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup',
    describeRoute({
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      operationId: 'GetSetup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IsOnboardingSchema)) },
          },
          description: 'allowed true or false',
        },
      },
      summary: 'Check if database has default user, org, bucket',
      tags: ['Setup'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    describeRoute({
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      operationId: 'PostSetup',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnboardingResponseSchema)),
            },
          },
          description: 'Created default user, bucket, org',
        },
        default: ServerErrorResponse,
      },
      summary: 'Set up initial user, org and bucket',
      tags: ['Setup'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
