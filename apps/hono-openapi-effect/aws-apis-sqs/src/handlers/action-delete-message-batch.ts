import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TooManyEntriesInBatchRequestSchema,
  EmptyBatchRequestSchema,
  BatchEntryIdsNotDistinctSchema,
  InvalidBatchEntryIdSchema,
  DeleteMessageBatchResultSchema,
} from '../components'

export const actionDeleteMessageBatchHandler = new Hono().post(
  '/#Action=DeleteMessageBatch',
  describeRoute({
    operationId: 'POST_DeleteMessageBatch',
    description:
      '<p>Deletes up to ten messages from the specified queue. This is a batch version of <code> <a>DeleteMessage</a>.</code> The result of the action on each message is reported individually in the response.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteMessageBatchResultSchema)),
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
        Action: Schema.Literal('DeleteMessageBatch'),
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
