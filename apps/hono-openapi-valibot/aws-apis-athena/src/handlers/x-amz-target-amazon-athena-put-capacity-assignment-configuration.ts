import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PutCapacityAssignmentConfigurationOutputSchema,
  PutCapacityAssignmentConfigurationInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
  describeRoute({
    operationId: 'PutCapacityAssignmentConfiguration',
    description:
      'Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutCapacityAssignmentConfigurationOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.PutCapacityAssignmentConfiguration'),
    }),
  ),
  validator('json', PutCapacityAssignmentConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
