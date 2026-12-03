import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
  GetCapacityAssignmentConfigurationInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
  describeRoute({
    operationId: 'GetCapacityAssignmentConfiguration',
    description:
      'Gets the capacity assignment configuration for a capacity reservation, if one exists.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetCapacityAssignmentConfigurationOutputSchema) },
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
      'x-amz-target': "'AmazonAthena.GetCapacityAssignmentConfiguration'",
    }),
  ),
  validator('json', GetCapacityAssignmentConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
