import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  InvalidTypeNameExceptionSchema,
  ResourceDataSyncNotFoundExceptionSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  InvalidAggregatorExceptionSchema,
  GetOpsSummaryResultSchema,
  GetOpsSummaryRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetOpsSummaryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetOpsSummary',
  describeRoute({
    operationId: 'GetOpsSummary',
    description:
      'View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetOpsSummaryResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ResourceDataSyncNotFoundException',
        content: {
          'application/json': { schema: resolver(ResourceDataSyncNotFoundExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '483': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '484': {
        description: 'InvalidTypeNameException',
        content: { 'application/json': { schema: resolver(InvalidTypeNameExceptionSchema) } },
      },
      '485': {
        description: 'InvalidAggregatorException',
        content: { 'application/json': { schema: resolver(InvalidAggregatorExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.GetOpsSummary'),
    }),
  ),
  validator('json', GetOpsSummaryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
