import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EncryptionTypeSchema,
  InvalidArgumentExceptionSchema,
  KeyIdSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopStreamEncryptionInputSchema,
  StreamARNSchema,
  StreamNameSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202StopstreamencryptionModel } from './model'

export const xAmzTargetKinesis20131202Stopstreamencryption = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EncryptionType: EncryptionTypeSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KeyId: KeyIdSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopStreamEncryptionInput: StopStreamEncryptionInputSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.StopStreamEncryption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202StopstreamencryptionModel.StopStreamEncryptionHeaders,
    body: 'StopStreamEncryptionInput',
    response: {
      200: t.Void(),
      480: 'InvalidArgumentException',
      481: 'LimitExceededException',
      482: 'ResourceInUseException',
      483: 'ResourceNotFoundException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disables server-side encryption for a specified stream. </p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>Stopping encryption is an asynchronous operation. Upon receiving the request, Kinesis Data Streams returns immediately and sets the status of the stream to <code>UPDATING</code>. After the update is complete, Kinesis Data Streams sets the status of the stream back to <code>ACTIVE</code>. Stopping encryption normally takes a few seconds to complete, but it can take minutes. You can continue to read and write data to your stream while its status is <code>UPDATING</code>. Once the status of the stream is <code>ACTIVE</code>, records written to the stream are no longer encrypted by Kinesis Data Streams. </p> <p>API Limits: You can successfully disable server-side encryption 25 times in a rolling 24-hour period. </p> <p>Note: It can take up to 5 seconds after the stream is in an <code>ACTIVE</code> status before all records written to the stream are no longer subject to encryption. After you disabled encryption, you can verify that encryption is not applied by inspecting the API response from <code>PutRecord</code> or <code>PutRecords</code>.</p>',
      operationId: 'StopStreamEncryption',
    },
  })
