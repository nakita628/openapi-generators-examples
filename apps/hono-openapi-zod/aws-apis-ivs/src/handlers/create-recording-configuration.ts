import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  PendingVerificationSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateRecordingConfigurationResponseSchema,
  S3DestinationConfigurationSchema,
  RecordingModeSchema,
  TargetIntervalSecondsSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
} from '../components'

export const createRecordingConfigurationHandler = new Hono().post(
  '/CreateRecordingConfiguration',
  describeRoute({
    operationId: 'CreateRecordingConfiguration',
    description:
      '<p>Creates a new recording configuration, used to enable recording to Amazon S3.</p> <p> <b>Known issue:</b> In the us-east-1 region, if you use the Amazon Web Services CLI to create a recording configuration, it returns success even if the S3 bucket is in a different region. In this case, the <code>state</code> of the recording configuration is <code>CREATE_FAILED</code> (instead of <code>ACTIVE</code>). (In other regions, the CLI correctly returns failure if the bucket is in a different region.)</p> <p> <b>Workaround:</b> Ensure that your S3 bucket is in the same region as the recording configuration. If you create a recording configuration in a different region as your S3 bucket, delete that recording configuration and create a new one with an S3 bucket from the correct region.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateRecordingConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'PendingVerification',
        content: { 'application/json': { schema: resolver(PendingVerificationSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '485': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      destinationConfiguration: z
        .object({
          s3: z
            .intersection(
              S3DestinationConfigurationSchema,
              z
                .any()
                .meta({
                  description:
                    'An S3 destination configuration where recorded videos will be stored.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
        }),
      name: z
        .string()
        .regex(/^[a-zA-Z0-9-_]*$/)
        .min(0)
        .max(128)
        .meta({
          description: 'Recording-configuration name. The value does not need to be unique.',
        })
        .exactOptional(),
      recordingReconnectWindowSeconds: z
        .int()
        .min(0)
        .max(300)
        .meta({
          description:
            'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        })
        .exactOptional(),
      thumbnailConfiguration: z
        .object({
          recordingMode: z
            .intersection(
              RecordingModeSchema,
              z
                .any()
                .meta({ description: 'Thumbnail recording mode. Default: <code>INTERVAL</code>.' }),
            )
            .exactOptional(),
          targetIntervalSeconds: z
            .intersection(
              TargetIntervalSecondsSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'An object representing a configuration of thumbnails for recorded video.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
