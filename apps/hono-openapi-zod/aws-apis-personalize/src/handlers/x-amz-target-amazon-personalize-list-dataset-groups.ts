import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidNextTokenExceptionSchema,
  ListDatasetGroupsResponseSchema,
  ListDatasetGroupsRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListDatasetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListDatasetGroups',
  describeRoute({
    operationId: 'ListDatasetGroups',
    description:
      'Returns a list of dataset groups. The response provides the properties for each dataset group, including the Amazon Resource Name (ARN). For more information on dataset groups, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDatasetGroupsResponseSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonPersonalize.ListDatasetGroups'),
    }),
  ),
  validator('json', ListDatasetGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
