import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  TagsPerResourceExceededLimitExceptionSchema,
  CreateStreamOutputSchema,
  TagValueSchema,
  AccountStreamLimitExceededExceptionSchema,
  DeviceStreamLimitExceededExceptionSchema,
  InvalidDeviceExceptionSchema,
} from '../components'

export const createStreamHandler = new Hono().post(
  '/createStream',
  describeRoute({
    operationId: 'CreateStream',
    description:
      '<p>Creates a new Kinesis video stream. </p> <p>When you create a new stream, Kinesis Video Streams assigns it a version number. When you change the stream\'s metadata, Kinesis Video Streams updates the version. </p> <p> <code>CreateStream</code> is an asynchronous operation.</p> <p>For information about how the service works, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/how-it-works.html">How it Works</a>. </p> <p>You must have permissions for the <code>KinesisVideo:CreateStream</code> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateStreamOutputSchema) } },
      },
      '480': {
        description: 'AccountStreamLimitExceededException',
        content: {
          'application/json': { schema: resolver(AccountStreamLimitExceededExceptionSchema) },
        },
      },
      '481': {
        description: 'DeviceStreamLimitExceededException',
        content: {
          'application/json': { schema: resolver(DeviceStreamLimitExceededExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '483': {
        description: 'InvalidDeviceException',
        content: { 'application/json': { schema: resolver(InvalidDeviceExceptionSchema) } },
      },
      '484': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '485': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'TagsPerResourceExceededLimitException',
        content: {
          'application/json': { schema: resolver(TagsPerResourceExceededLimitExceptionSchema) },
        },
      },
    },
  }),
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
  validator(
    'json',
    v.object({
      DeviceName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
          ),
        ),
      ),
      StreamName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
        ),
      ),
      MediaType: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description(
            '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
          ),
        ),
      ),
      KmsKeyId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
          ),
        ),
      ),
      DataRetentionInHours: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
