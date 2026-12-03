import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  KMSDisabledExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KMSAccessDeniedExceptionSchema,
  KMSNotFoundExceptionSchema,
  KMSOptInRequiredSchema,
  KMSThrottlingExceptionSchema,
  StartStreamEncryptionInputSchema,
} from '../components'

export const xAmzTargetKinesis20131202StartStreamEncryptionHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.StartStreamEncryption',
  describeRoute({
    operationId: 'StartStreamEncryption',
    description:
      '<p>Enables or updates server-side encryption using an Amazon Web Services KMS key for a specified stream. </p> <p>Starting encryption is an asynchronous operation. Upon receiving the request, Kinesis Data Streams returns immediately and sets the status of the stream to <code>UPDATING</code>. After the update is complete, Kinesis Data Streams sets the status of the stream back to <code>ACTIVE</code>. Updating or applying encryption normally takes a few seconds to complete, but it can take minutes. You can continue to read and write data to your stream while its status is <code>UPDATING</code>. Once the status of the stream is <code>ACTIVE</code>, encryption begins for records written to the stream. </p> <p>API Limits: You can successfully apply a new Amazon Web Services KMS key for server-side encryption 25 times in a rolling 24-hour period.</p> <p>Note: It can take up to 5 seconds after the stream is in an <code>ACTIVE</code> status before all records written to the stream are encrypted. After you enable encryption, you can verify that encryption is applied by inspecting the API response from <code>PutRecord</code> or <code>PutRecords</code>.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'KMSDisabledException',
        content: { 'application/json': { schema: resolver(KMSDisabledExceptionSchema) } },
      },
      '485': {
        description: 'KMSInvalidStateException',
        content: { 'application/json': { schema: resolver(KMSInvalidStateExceptionSchema) } },
      },
      '486': {
        description: 'KMSAccessDeniedException',
        content: { 'application/json': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
      },
      '487': {
        description: 'KMSNotFoundException',
        content: { 'application/json': { schema: resolver(KMSNotFoundExceptionSchema) } },
      },
      '488': {
        description: 'KMSOptInRequired',
        content: { 'application/json': { schema: resolver(KMSOptInRequiredSchema) } },
      },
      '489': {
        description: 'KMSThrottlingException',
        content: { 'application/json': { schema: resolver(KMSThrottlingExceptionSchema) } },
      },
      '490': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Kinesis_20131202.StartStreamEncryption'),
    }),
  ),
  validator('json', StartStreamEncryptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
