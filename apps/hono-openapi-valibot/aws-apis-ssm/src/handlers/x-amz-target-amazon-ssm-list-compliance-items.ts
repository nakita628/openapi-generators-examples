import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  ListComplianceItemsResultSchema,
  ListComplianceItemsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
  describeRoute({
    operationId: 'ListComplianceItems',
    description:
      'For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListComplianceItemsResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceType',
        content: { 'application/json': { schema: resolver(InvalidResourceTypeSchema) } },
      },
      '481': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '484': {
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
      'x-amz-target': v.literal('AmazonSSM.ListComplianceItems'),
    }),
  ),
  validator('json', ListComplianceItemsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
