import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonAthena.PutCapacityAssignmentConfiguration'",
    }),
  ),
  validator('json', PutCapacityAssignmentConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
