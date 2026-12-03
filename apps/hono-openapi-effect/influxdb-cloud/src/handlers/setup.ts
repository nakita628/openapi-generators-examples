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
      summary: 'Retrieve setup status',
      description:
        'Check if setup is allowed. Returns `true` if no default user, organization, or bucket have been created.',
      responses: {
        '200': {
          description: 'Setup is allowed, true or false',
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
      summary: 'Create an initial user, organization, and bucket',
      description:
        'Post an onboarding request to create an initial user, organization, and bucket.',
      responses: {
        '201': {
          description: 'The created default user, bucket, and organization',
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
  .post(
    '/setup/user',
    describeRoute({
      operationId: 'PostSetupUser',
      tags: ['Setup'],
      summary: 'Create a new user, organization, and bucket',
      description: 'Post an onboarding request to create a new user, organization, and bucket.',
      responses: {
        '201': {
          description: 'The created default user, bucket, and organization.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnboardingResponseSchema)),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
