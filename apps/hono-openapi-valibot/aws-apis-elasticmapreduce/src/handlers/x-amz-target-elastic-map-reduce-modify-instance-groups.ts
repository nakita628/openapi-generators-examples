import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InternalServerErrorSchema, ModifyInstanceGroupsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceModifyInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
  describeRoute({
    operationId: 'ModifyInstanceGroups',
    description:
      'ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('ElasticMapReduce.ModifyInstanceGroups'),
    }),
  ),
  validator('json', ModifyInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
