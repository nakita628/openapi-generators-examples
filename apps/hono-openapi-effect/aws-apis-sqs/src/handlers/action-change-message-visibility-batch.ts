import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ChangeMessageVisibilityBatchResultSchema,
  TooManyEntriesInBatchRequestSchema,
  EmptyBatchRequestSchema,
  BatchEntryIdsNotDistinctSchema,
  InvalidBatchEntryIdSchema,
} from '../components'

export const actionChangeMessageVisibilityBatchHandler = new Hono().post(
  '/#Action=ChangeMessageVisibilityBatch',
  describeRoute({
    operationId: 'POST_ChangeMessageVisibilityBatch',
    description:
      '<p>Changes the visibility timeout of multiple messages. This is a batch version of <code> <a>ChangeMessageVisibility</a>.</code> The result of the action on each message is reported individually in the response. You can send up to 10 <code> <a>ChangeMessageVisibility</a> </code> requests with each <code>ChangeMessageVisibilityBatch</code> action.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(ChangeMessageVisibilityBatchResultSchema)),
          },
        },
      },
      '480': {
        description: 'TooManyEntriesInBatchRequest',
        content: {
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyEntriesInBatchRequestSchema)),
          },
        },
      },
      '481': {
        description: 'EmptyBatchRequest',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EmptyBatchRequestSchema)) },
        },
      },
      '482': {
        description: 'BatchEntryIdsNotDistinct',
        content: {
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(BatchEntryIdsNotDistinctSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidBatchEntryId',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidBatchEntryIdSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Action: Schema.Literal('ChangeMessageVisibilityBatch'),
        Version: Schema.Literal('2012-11-05'),
      }),
    ),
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
  (c) => { throw new Error('Not implemented') },
)
