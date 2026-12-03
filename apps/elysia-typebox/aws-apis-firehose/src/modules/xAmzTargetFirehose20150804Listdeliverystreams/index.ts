import { Elysia } from 'elysia'
import {
  BooleanObjectSchema,
  DeliveryStreamNameSchema,
  DeliveryStreamNameListSchema,
  DeliveryStreamTypeSchema,
  ListDeliveryStreamsInputSchema,
  ListDeliveryStreamsInputLimitSchema,
  ListDeliveryStreamsOutputSchema,
} from '../../components/schemas'
import { XAmzTargetFirehose20150804ListdeliverystreamsModel } from './model'

export const xAmzTargetFirehose20150804Listdeliverystreams = new Elysia()
  .model({
    BooleanObject: BooleanObjectSchema,
    DeliveryStreamName: DeliveryStreamNameSchema,
    DeliveryStreamNameList: DeliveryStreamNameListSchema,
    DeliveryStreamType: DeliveryStreamTypeSchema,
    ListDeliveryStreamsInput: ListDeliveryStreamsInputSchema,
    ListDeliveryStreamsInputLimit: ListDeliveryStreamsInputLimitSchema,
    ListDeliveryStreamsOutput: ListDeliveryStreamsOutputSchema,
  })
  .post('/#X-Amz-Target=Firehose_20150804.ListDeliveryStreams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFirehose20150804ListdeliverystreamsModel.ListDeliveryStreamsHeaders,
    body: 'ListDeliveryStreamsInput',
    response: { 200: 'ListDeliveryStreamsOutput' },
    detail: {
      tags: [],
      description:
        '<p>Lists your delivery streams in alphabetical order of their names.</p> <p>The number of delivery streams might be too large to return using a single call to <code>ListDeliveryStreams</code>. You can limit the number of delivery streams returned, using the <code>Limit</code> parameter. To determine whether there are more delivery streams to list, check the value of <code>HasMoreDeliveryStreams</code> in the output. If there are more delivery streams to list, you can request them by calling this operation again and setting the <code>ExclusiveStartDeliveryStreamName</code> parameter to the name of the last delivery stream returned in the last call.</p>',
      operationId: 'ListDeliveryStreams',
    },
  })
