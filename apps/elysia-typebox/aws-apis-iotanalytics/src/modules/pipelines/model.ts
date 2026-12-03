import { t, type UnwrapSchema } from 'elysia'
import {
  PipelineActivitySchema,
  S3PathChannelMessagesSchema,
  TagSchema,
} from '../../components/schemas'

export const PipelinesModel = {
  CancelPipelineReprocessingParams: t.Object({
    pipelineName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
    reprocessingId: t.String(),
  }),
  CancelPipelineReprocessingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPipelinesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListPipelinesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePipelineBody: t.Object({
    pipelineName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the pipeline.',
    }),
    pipelineActivities: t.Array(PipelineActivitySchema, {
      minItems: 1,
      maxItems: 25,
      description:
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Metadata which can be used to manage the pipeline.',
      }),
    ),
  }),
  DescribePipelineParams: t.Object({
    pipelineName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DescribePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePipelineParams: t.Object({
    pipelineName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  UpdatePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePipelineBody: t.Object({
    pipelineActivities: t.Array(PipelineActivitySchema, {
      minItems: 1,
      maxItems: 25,
      description:
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
    }),
  }),
  DeletePipelineParams: t.Object({
    pipelineName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeletePipelineHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartPipelineReprocessingParams: t.Object({
    pipelineName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  StartPipelineReprocessingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartPipelineReprocessingBody: t.Object({
    startTime: t.Optional(
      t.Date({
        description:
          '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
      }),
    ),
    endTime: t.Optional(
      t.Date({
        description:
          '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
      }),
    ),
    channelMessages: t.Optional(
      t.Object(
        { s3Paths: t.Optional(t.Intersect([S3PathChannelMessagesSchema, t.Unknown()])) },
        { description: 'Specifies one or more sets of channel messages.' },
      ),
    ),
  }),
} as const

export type PipelinesModel = {
  [k in keyof typeof PipelinesModel]: UnwrapSchema<(typeof PipelinesModel)[k]>
}
