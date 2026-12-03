import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetBlockPublicAccessConfigurationOutputSchema,
  GetBlockPublicAccessConfigurationInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
  describeRoute({
    operationId: 'GetBlockPublicAccessConfiguration',
    description:
      'Returns the Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/configure-block-public-access.html">Configure Block Public Access for Amazon EMR</a> in the <i>Amazon EMR Management Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetBlockPublicAccessConfigurationOutputSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.GetBlockPublicAccessConfiguration'),
    }),
  ),
  validator('json', GetBlockPublicAccessConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
