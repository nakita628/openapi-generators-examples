import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(IsOnboardingSchema) } },
          description: 'allowed true or false',
        },
      },
      summary: 'Check if database has default user, org, bucket',
      tags: ['Setup'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    describeRoute({
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      operationId: 'PostSetup',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OnboardingResponseSchema) } },
          description: 'Created default user, bucket, org',
        },
        default: ServerErrorResponse,
      },
      summary: 'Set up initial user, org and bucket',
      tags: ['Setup'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', OnboardingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
