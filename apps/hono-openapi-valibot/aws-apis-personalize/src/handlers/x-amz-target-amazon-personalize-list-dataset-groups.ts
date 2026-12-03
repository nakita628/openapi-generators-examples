import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonPersonalize.ListDatasetGroups'),
    }),
  ),
  validator('json', ListDatasetGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
