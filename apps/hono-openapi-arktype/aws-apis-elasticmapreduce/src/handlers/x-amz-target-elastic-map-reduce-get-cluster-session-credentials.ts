import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.GetClusterSessionCredentials'",
    }),
  ),
  validator('json', GetClusterSessionCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
