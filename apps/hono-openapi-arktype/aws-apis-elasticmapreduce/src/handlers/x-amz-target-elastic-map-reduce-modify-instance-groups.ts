import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.ModifyInstanceGroups'",
    }),
  ),
  validator('json', ModifyInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
