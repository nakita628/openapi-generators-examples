import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  ListResourceComplianceSummariesResultSchema,
  ListResourceComplianceSummariesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListResourceComplianceSummariesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
  describeRoute({
    operationId: 'ListResourceComplianceSummaries',
    description:
      'Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListResourceComplianceSummariesResultSchema) },
        },
      },
      '480': {
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '481': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.ListResourceComplianceSummaries'),
    }),
  ),
  validator('json', ListResourceComplianceSummariesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
