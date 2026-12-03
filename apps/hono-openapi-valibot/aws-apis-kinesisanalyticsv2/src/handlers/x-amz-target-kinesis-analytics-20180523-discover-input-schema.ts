import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DiscoverInputSchemaResponseSchema,
  DiscoverInputSchemaRequestSchema,
  UnableToDetectSchemaExceptionSchema,
  ResourceProvisionedThroughputExceededExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523DiscoverInputSchemaHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema',
  describeRoute({
    operationId: 'DiscoverInputSchema',
    description:
      '<p>Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema.</p> <p> You can use the inferred schema when configuring a streaming source for your application. When you create an application using the Kinesis Data Analytics console, the console uses this operation to infer a schema and show it in the console user interface. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DiscoverInputSchemaResponseSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'UnableToDetectSchemaException',
        content: { 'application/json': { schema: resolver(UnableToDetectSchemaExceptionSchema) } },
      },
      '482': {
        description: 'ResourceProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(ResourceProvisionedThroughputExceededExceptionSchema),
          },
        },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '485': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('KinesisAnalytics_20180523.DiscoverInputSchema'),
    }),
  ),
  validator('json', DiscoverInputSchemaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
