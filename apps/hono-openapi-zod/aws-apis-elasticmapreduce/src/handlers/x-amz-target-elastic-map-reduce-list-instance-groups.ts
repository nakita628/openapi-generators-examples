import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListInstanceGroupsOutputSchema,
  ListInstanceGroupsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
  describeRoute({
    operationId: 'ListInstanceGroups',
    description: 'Provides all available details about the instance groups in a cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInstanceGroupsOutputSchema) } },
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
  validator('query', z.object({ Marker: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('ElasticMapReduce.ListInstanceGroups'),
    }),
  ),
  validator('json', ListInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
