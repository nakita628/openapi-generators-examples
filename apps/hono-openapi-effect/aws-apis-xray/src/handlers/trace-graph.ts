import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TraceIdSchema,
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetTraceGraphResultSchema,
} from '../components'

export const traceGraphHandler = new Hono().post(
  '/TraceGraph',
  describeRoute({
    operationId: 'GetTraceGraph',
    description: 'Retrieves a service graph for one or more specific trace IDs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetTraceGraphResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        TraceIds: Schema.Array(TraceIdSchema).annotate({
          description: 'Trace IDs of requests for which to generate a service graph.',
        }),
        NextToken: Schema.optionalKey(Schema.String.annotate({ description: 'Pagination token.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
