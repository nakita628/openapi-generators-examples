import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.AddInstanceGroups'",
    }),
  ),
  validator('json', AddInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
