import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerErrorSchema,
  TrimmedDataAccessExceptionSchema,
  GetShardIteratorOutputSchema,
  GetShardIteratorInputSchema,
} from '../components'

export const xAmzTargetDynamoDbStreams20120810GetShardIteratorHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
  describeRoute({
    operationId: 'GetShardIterator',
    description:
      '<p>Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent <code>GetRecords</code> request to read the stream records from the shard.</p> <note> <p>A shard iterator expires 15 minutes after it is returned to the requester.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetShardIteratorOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '482': {
        description: 'TrimmedDataAccessException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TrimmedDataAccessExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('DynamoDBStreams_20120810.GetShardIterator'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetShardIteratorInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
