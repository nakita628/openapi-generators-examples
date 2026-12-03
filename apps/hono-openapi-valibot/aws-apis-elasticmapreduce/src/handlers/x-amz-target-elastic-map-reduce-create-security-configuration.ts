import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.CreateSecurityConfiguration'),
    }),
  ),
  validator('json', CreateSecurityConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
