import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateChannelResponseSchema,
  TagValueSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  PendingVerificationSchema,
  ServiceQuotaExceededExceptionSchema,
} from '../components'

export const createChannelHandler = new Hono().post(
  '/CreateChannel',
  describeRoute({
    operationId: 'CreateChannel',
    description: 'Creates a new channel and an associated stream key to start streaming.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateChannelResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PendingVerification',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PendingVerificationSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorized: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
          }),
        ),
        insecureIngest: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
          }),
        ),
        latencyMode: Schema.optionalKey(
          Schema.Literals(['NORMAL', 'LOW']).annotate({
            description:
              'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Channel name.' }),
        ),
        recordingConfigurationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
          }),
        ),
        tags: Schema.optionalKey(
          Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['BASIC', 'STANDARD']).annotate({
            description:
              '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
