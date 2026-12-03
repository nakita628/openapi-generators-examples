import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonSSM.GetOpsSummary'),
    }),
  ),
  validator('json', GetOpsSummaryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
