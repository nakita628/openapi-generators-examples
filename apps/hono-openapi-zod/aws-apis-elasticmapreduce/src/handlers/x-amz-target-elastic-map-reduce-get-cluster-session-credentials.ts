import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  GetClusterSessionCredentialsOutputSchema,
  GetClusterSessionCredentialsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
  describeRoute({
    operationId: 'GetClusterSessionCredentials',
    description:
      'Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetClusterSessionCredentialsOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': z.literal('ElasticMapReduce.GetClusterSessionCredentials'),
    }),
  ),
  validator('json', GetClusterSessionCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
