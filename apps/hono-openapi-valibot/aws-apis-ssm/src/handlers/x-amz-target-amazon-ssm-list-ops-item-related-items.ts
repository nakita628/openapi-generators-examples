import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  OpsItemInvalidParameterExceptionSchema,
  ListOpsItemRelatedItemsResponseSchema,
  ListOpsItemRelatedItemsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListOpsItemRelatedItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
  describeRoute({
    operationId: 'ListOpsItemRelatedItems',
    description:
      'Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a capability of Amazon Web Services Systems Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListOpsItemRelatedItemsResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': { schema: resolver(OpsItemInvalidParameterExceptionSchema) },
        },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonSSM.ListOpsItemRelatedItems'),
    }),
  ),
  validator('json', ListOpsItemRelatedItemsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
