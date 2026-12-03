import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.ListOpsItemRelatedItems'",
    }),
  ),
  validator('json', ListOpsItemRelatedItemsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
