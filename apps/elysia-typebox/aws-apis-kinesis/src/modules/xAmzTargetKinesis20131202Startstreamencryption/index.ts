import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EncryptionTypeSchema,
  InvalidArgumentExceptionSchema,
  KMSAccessDeniedExceptionSchema,
  KMSDisabledExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KMSNotFoundExceptionSchema,
  KMSOptInRequiredSchema,
  KMSThrottlingExceptionSchema,
  KeyIdSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartStreamEncryptionInputSchema,
  StreamARNSchema,
  StreamNameSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202StartstreamencryptionModel } from './model'

export const xAmzTargetKinesis20131202Startstreamencryption = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EncryptionType: EncryptionTypeSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KMSAccessDeniedException: KMSAccessDeniedExceptionSchema,
    KMSDisabledException: KMSDisabledExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KMSNotFoundException: KMSNotFoundExceptionSchema,
    KMSOptInRequired: KMSOptInRequiredSchema,
    KMSThrottlingException: KMSThrottlingExceptionSchema,
    KeyId: KeyIdSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartStreamEncryptionInput: StartStreamEncryptionInputSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.StartStreamEncryption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202StartstreamencryptionModel.StartStreamEncryptionHeaders,
    body: 'StartStreamEncryptionInput',
    response: {
      200: t.Void(),
      480: 'InvalidArgumentException',
      481: 'LimitExceededException',
      482: 'ResourceInUseException',
      483: 'ResourceNotFoundException',
      484: 'KMSDisabledException',
      485: 'KMSInvalidStateException',
      486: 'KMSAccessDeniedException',
      487: 'KMSNotFoundException',
      488: 'KMSOptInRequired',
      489: 'KMSThrottlingException',
      490: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables or updates server-side encryption using an Amazon Web Services KMS key for a specified stream. </p> <p>Starting encryption is an asynchronous operation. Upon receiving the request, Kinesis Data Streams returns immediately and sets the status of the stream to <code>UPDATING</code>. After the update is complete, Kinesis Data Streams sets the status of the stream back to <code>ACTIVE</code>. Updating or applying encryption normally takes a few seconds to complete, but it can take minutes. You can continue to read and write data to your stream while its status is <code>UPDATING</code>. Once the status of the stream is <code>ACTIVE</code>, encryption begins for records written to the stream. </p> <p>API Limits: You can successfully apply a new Amazon Web Services KMS key for server-side encryption 25 times in a rolling 24-hour period.</p> <p>Note: It can take up to 5 seconds after the stream is in an <code>ACTIVE</code> status before all records written to the stream are encrypted. After you enable encryption, you can verify that encryption is applied by inspecting the API response from <code>PutRecord</code> or <code>PutRecords</code>.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
      operationId: 'StartStreamEncryption',
    },
  })
