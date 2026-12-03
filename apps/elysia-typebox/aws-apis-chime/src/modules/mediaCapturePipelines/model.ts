import { t, type UnwrapSchema } from 'elysia'
import { ArtifactsConfigurationSchema, SourceConfigurationSchema } from '../../components/schemas'

export const MediaCapturePipelinesModel = {
  ListMediaCapturePipelinesQuery: t.Object({
    'next-token': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMediaCapturePipelinesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMediaCapturePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMediaCapturePipelineBody: t.Object({
    SourceType: t.Literal('ChimeSdkMeeting', {
      description:
        'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
    }),
    SourceArn: t.String({
      pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
      minLength: 1,
      maxLength: 1024,
      description: 'ARN of the source from which the media artifacts are captured.',
    }),
    SinkType: t.Literal('S3Bucket', {
      description:
        'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
    }),
    SinkArn: t.String({
      pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
      minLength: 1,
      maxLength: 1024,
      description: 'The ARN of the sink type.',
    }),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '[-_a-zA-Z0-9]*',
        minLength: 2,
        maxLength: 64,
        description:
          'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
      }),
    ),
    ChimeSdkMeetingConfiguration: t.Optional(
      t.Object(
        {
          SourceConfiguration: t.Optional(t.Intersect([SourceConfigurationSchema, t.Unknown()])),
          ArtifactsConfiguration: t.Optional(
            t.Intersect([ArtifactsConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
        },
      ),
    ),
  }),
  GetMediaCapturePipelineParams: t.Object({
    mediaPipelineId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  GetMediaCapturePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMediaCapturePipelineParams: t.Object({
    mediaPipelineId: t.String({ pattern: '[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}' }),
  }),
  DeleteMediaCapturePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type MediaCapturePipelinesModel = {
  [k in keyof typeof MediaCapturePipelinesModel]: UnwrapSchema<
    (typeof MediaCapturePipelinesModel)[k]
  >
}
