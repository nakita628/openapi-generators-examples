import { Elysia, t } from 'elysia'
import {
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  StreamModeSchema,
  StreamModeDetailsSchema,
  UpdateStreamModeInputSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202UpdatestreammodeModel } from './model'

export const xAmzTargetKinesis20131202Updatestreammode = new Elysia()
  .model({
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    StreamMode: StreamModeSchema,
    StreamModeDetails: StreamModeDetailsSchema,
    UpdateStreamModeInput: UpdateStreamModeInputSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202UpdatestreammodeModel.UpdateStreamModeHeaders,
    body: 'UpdateStreamModeInput',
    response: {
      200: t.Void(),
      480: 'InvalidArgumentException',
      481: 'LimitExceededException',
      482: 'ResourceInUseException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Updates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data stream. ',
      operationId: 'UpdateStreamMode',
    },
  })
