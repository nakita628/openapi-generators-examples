import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  InvalidFilterValueSchema,
  InvalidFilterOptionSchema,
  InvalidKeyIdSchema,
  GetParametersByPathResultSchema,
  GetParametersByPathRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetParametersByPathHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParametersByPath',
  describeRoute({
    operationId: 'GetParametersByPath',
    description:
      '<p>Retrieve information about one or more parameters in a specific hierarchy. </p> <p>Request results are returned on a best-effort basis. If you specify <code>MaxResults</code> in the request, the response includes information up to the limit specified. The number of items returned, however, can be between zero and the value of <code>MaxResults</code>. If the service reaches an internal limit while processing the results, it stops the operation and returns the matching values up to that point and a <code>NextToken</code>. You can specify the <code>NextToken</code> in a subsequent call to get the next set of results.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetParametersByPathResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidFilterKey',
        content: { 'application/json': { schema: resolver(InvalidFilterKeySchema) } },
      },
      '482': {
        description: 'InvalidFilterOption',
        content: { 'application/json': { schema: resolver(InvalidFilterOptionSchema) } },
      },
      '483': {
        description: 'InvalidFilterValue',
        content: { 'application/json': { schema: resolver(InvalidFilterValueSchema) } },
      },
      '484': {
        description: 'InvalidKeyId',
        content: { 'application/json': { schema: resolver(InvalidKeyIdSchema) } },
      },
      '485': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.GetParametersByPath'),
    }),
  ),
  validator('json', GetParametersByPathRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
