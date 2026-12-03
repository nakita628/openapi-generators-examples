import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  GeneralServerErrorResponse,
} from '../components'

export const setupHandler = new Hono()
  .get(
    '/setup',
    describeRoute({
      operationId: 'GetSetup',
      tags: ['Setup'],
      summary: 'Check if database has default user, org, bucket',
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      responses: {
        '200': {
          description: 'allowed true or false',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IsOnboardingSchema)) },
          },
        },
      },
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
      operationId: 'PostSetup',
      tags: ['Setup'],
      summary: 'Set up initial user, org and bucket',
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      responses: {
        '201': {
          description: 'Created default user, bucket, org',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnboardingResponseSchema)),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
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
