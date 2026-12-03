import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  CreateSecurityConfigurationOutputSchema,
  CreateSecurityConfigurationInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceCreateSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
  describeRoute({
    operationId: 'CreateSecurityConfiguration',
    description:
      'Creates a security configuration, which is stored in the service and can be specified when a cluster is created.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateSecurityConfigurationOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.CreateSecurityConfiguration'",
    }),
  ),
  validator('json', CreateSecurityConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
