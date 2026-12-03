import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'KMSDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSDisabledExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'KMSInvalidStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'KMSAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSAccessDeniedExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'KMSNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSNotFoundExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'KMSOptInRequired',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSOptInRequiredSchema)),
          },
        },
      },
      '489': {
        description: 'KMSThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSThrottlingExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Kinesis_20131202.StartStreamEncryption'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartStreamEncryptionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
