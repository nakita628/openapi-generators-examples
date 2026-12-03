import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ModifyClusterOutputSchema,
  ModifyClusterInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceModifyClusterHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
  describeRoute({
    operationId: 'ModifyCluster',
    description:
      'Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ModifyClusterOutputSchema) } },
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
      'x-amz-target': z.literal('ElasticMapReduce.ModifyCluster'),
    }),
  ),
  validator('json', ModifyClusterInputSchema),
  (c) => { throw new Error('Not implemented') },
)
