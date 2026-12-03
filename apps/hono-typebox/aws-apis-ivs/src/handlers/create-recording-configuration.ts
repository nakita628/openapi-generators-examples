import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  S3DestinationConfigurationSchema,
  RecordingModeSchema,
  TargetIntervalSecondsSchema,
} from '../components'

export const createRecordingConfigurationHandler = new Hono().post(
  '/CreateRecordingConfiguration',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      destinationConfiguration: Type.Object(
        {
          s3: Type.Optional(
            Type.Intersect([
              S3DestinationConfigurationSchema,
              Type.Any({
                description:
                  'An S3 destination configuration where recorded videos will be stored.',
              }),
            ]),
          ),
        },
        {
          description:
            'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
        },
      ),
      name: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9-_]*$',
          minLength: 0,
          maxLength: 128,
          description: 'Recording-configuration name. The value does not need to be unique.',
        }),
      ),
      recordingReconnectWindowSeconds: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 300,
          description:
            'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
        }),
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        }),
      ),
      thumbnailConfiguration: Type.Optional(
        Type.Object(
          {
            recordingMode: Type.Optional(
              Type.Intersect([
                RecordingModeSchema,
                Type.Any({
                  description: 'Thumbnail recording mode. Default: <code>INTERVAL</code>.',
                }),
              ]),
            ),
            targetIntervalSeconds: Type.Optional(
              Type.Intersect([
                TargetIntervalSecondsSchema,
                Type.Any({
                  description:
                    '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
                }),
              ]),
            ),
          },
          {
            description: 'An object representing a configuration of thumbnails for recorded video.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
