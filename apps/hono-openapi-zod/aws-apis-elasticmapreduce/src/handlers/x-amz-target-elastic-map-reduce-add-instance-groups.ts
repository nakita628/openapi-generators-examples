import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.AddInstanceGroups'),
    }),
  ),
  validator('json', AddInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
