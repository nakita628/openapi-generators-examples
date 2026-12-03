import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  LimitExceededExceptionSchema,
  CreateAvailabilityConfigurationResponseSchema,
  CreateAvailabilityConfigurationRequestSchema,
  NameAvailabilityExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
  describeRoute({
    operationId: 'CreateAvailabilityConfiguration',
    description:
      'Creates an <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateAvailabilityConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '482': {
        description: 'NameAvailabilityException',
        content: { 'application/json': { schema: resolver(NameAvailabilityExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkMailService.CreateAvailabilityConfiguration'),
    }),
  ),
  validator('json', CreateAvailabilityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
