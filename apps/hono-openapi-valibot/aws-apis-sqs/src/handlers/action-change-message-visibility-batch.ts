import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'text/xml': { schema: resolver(ChangeMessageVisibilityBatchResultSchema) } },
      },
      '480': {
        description: 'TooManyEntriesInBatchRequest',
        content: { 'text/xml': { schema: resolver(TooManyEntriesInBatchRequestSchema) } },
      },
      '481': {
        description: 'EmptyBatchRequest',
        content: { 'text/xml': { schema: resolver(EmptyBatchRequestSchema) } },
      },
      '482': {
        description: 'BatchEntryIdsNotDistinct',
        content: { 'text/xml': { schema: resolver(BatchEntryIdsNotDistinctSchema) } },
      },
      '483': {
        description: 'InvalidBatchEntryId',
        content: { 'text/xml': { schema: resolver(InvalidBatchEntryIdSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      Action: v.literal('ChangeMessageVisibilityBatch'),
      Version: v.literal('2012-11-05'),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
