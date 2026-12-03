import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.ModifyCluster'),
    }),
  ),
  validator('json', ModifyClusterInputSchema),
  (c) => { throw new Error('Not implemented') },
)
