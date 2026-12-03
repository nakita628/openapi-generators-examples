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
      summary: 'Check if database has default user, org, bucket',
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      responses: {
        '200': {
          description: 'allowed true or false',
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
      summary: 'Set up initial user, org and bucket',
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      responses: {
        '201': {
          description: 'Created default user, bucket, org',
          content: { 'application/json': { schema: resolver(OnboardingResponseSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
