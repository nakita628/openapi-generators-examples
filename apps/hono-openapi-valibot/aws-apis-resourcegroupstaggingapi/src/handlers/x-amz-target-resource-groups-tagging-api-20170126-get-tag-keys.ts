import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottledExceptionSchema,
  PaginationTokenExpiredExceptionSchema,
  GetTagKeysOutputSchema,
  GetTagKeysInputSchema,
} from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126GetTagKeysHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
  describeRoute({
    operationId: 'GetTagKeys',
    description:
      '<p>Returns all tag keys currently in use in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTagKeysOutputSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'PaginationTokenExpiredException',
        content: {
          'application/json': { schema: resolver(PaginationTokenExpiredExceptionSchema) },
        },
      },
    },
  }),
  validator('query', v.partial(v.object({ PaginationToken: v.string() }))),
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
      'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.GetTagKeys'),
    }),
  ),
  validator('json', GetTagKeysInputSchema),
  (c) => { throw new Error('Not implemented') },
)
