import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(IsOnboardingSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(OnboardingResponseSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', OnboardingRequestSchema),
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
          content: { 'application/json': { schema: resolver(OnboardingResponseSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
