import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddInstanceGroupsOutputSchema,
  AddInstanceGroupsInputSchema,
  InternalServerErrorSchema,
} from '../components'

export const xAmzTargetElasticMapReduceAddInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
  describeRoute({
    operationId: 'AddInstanceGroups',
    description: 'Adds one or more instance groups to a running cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddInstanceGroupsOutputSchema) } },
      },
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
      'x-amz-target': v.literal('ElasticMapReduce.AddInstanceGroups'),
    }),
  ),
  validator('json', AddInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
