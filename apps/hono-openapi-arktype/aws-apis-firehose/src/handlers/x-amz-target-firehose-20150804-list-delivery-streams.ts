import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListDeliveryStreamsOutputSchema, ListDeliveryStreamsInputSchema } from '../components'

export const xAmzTargetFirehose20150804ListDeliveryStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
  describeRoute({
    operationId: 'ListDeliveryStreams',
    description:
      '<p>Lists your delivery streams in alphabetical order of their names.</p> <p>The number of delivery streams might be too large to return using a single call to <code>ListDeliveryStreams</code>. You can limit the number of delivery streams returned, using the <code>Limit</code> parameter. To determine whether there are more delivery streams to list, check the value of <code>HasMoreDeliveryStreams</code> in the output. If there are more delivery streams to list, you can request them by calling this operation again and setting the <code>ExclusiveStartDeliveryStreamName</code> parameter to the name of the last delivery stream returned in the last call.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeliveryStreamsOutputSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Firehose_20150804.ListDeliveryStreams'",
    }),
  ),
  validator('json', ListDeliveryStreamsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
