import { t, type UnwrapSchema } from 'elysia'
import {
  AwsJobAbortCriteriaListSchema,
  AwsJobExponentialRolloutRateSchema,
  AwsJobTimeoutInProgressTimeoutInMinutesSchema,
  ExpiresInSecondsSchema,
  MaximumPerMinuteSchema,
  OTAUpdateFileSchema,
  ProtocolSchema,
  TagSchema,
  TargetSchema,
  ValueSchema,
} from '../../components/schemas'

export const OtaupdatesModel = {
  GetOTAUpdateParams: t.Object({
    otaUpdateId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  GetOTAUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOTAUpdateParams: t.Object({
    otaUpdateId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateOTAUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOTAUpdateBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description: 'The description of the OTA update.',
      }),
    ),
    targets: t.Array(TargetSchema, {
      minItems: 1,
      description: 'The devices targeted to receive OTA updates.',
    }),
    protocols: t.Optional(
      t.Array(ProtocolSchema, {
        minItems: 1,
        maxItems: 2,
        description:
          'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
      }),
    ),
    targetSelection: t.Optional(
      t.UnionEnum(['CONTINUOUS', 'SNAPSHOT'], {
        description:
          'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
        default: undefined,
      }),
    ),
    awsJobExecutionsRolloutConfig: t.Optional(
      t.Object(
        {
          maximumPerMinute: t.Optional(t.Intersect([MaximumPerMinuteSchema, t.Unknown()])),
          exponentialRate: t.Optional(
            t.Intersect([AwsJobExponentialRolloutRateSchema, t.Unknown()]),
          ),
        },
        { description: 'Configuration for the rollout of OTA updates.' },
      ),
    ),
    awsJobPresignedUrlConfig: t.Optional(
      t.Object(
        { expiresInSec: t.Optional(t.Intersect([ExpiresInSecondsSchema, t.Unknown()])) },
        {
          description:
            'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
        },
      ),
    ),
    awsJobAbortConfig: t.Optional(
      t.Object(
        {
          abortCriteriaList: t.Optional(t.Intersect([AwsJobAbortCriteriaListSchema, t.Unknown()])),
        },
        { description: 'The criteria that determine when and how a job abort takes place.' },
      ),
    ),
    awsJobTimeoutConfig: t.Optional(
      t.Object(
        {
          inProgressTimeoutInMinutes: t.Optional(
            t.Intersect([AwsJobTimeoutInProgressTimeoutInMinutesSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        },
      ),
    ),
    files: t.Array(OTAUpdateFileSchema, {
      minItems: 1,
      description: 'The files to be streamed by the OTA update.',
    }),
    roleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
    }),
    additionalParameters: t.Optional(
      t.Record(t.String(), ValueSchema, {
        description: 'A list of additional OTA update parameters which are name-value pairs.',
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'Metadata which can be used to manage updates.' }),
    ),
  }),
  DeleteOTAUpdateParams: t.Object({
    otaUpdateId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteOTAUpdateQuery: t.Object({
    deleteStream: t.Optional(t.Boolean()),
    forceDeleteAWSJob: t.Optional(t.Boolean()),
  }),
  DeleteOTAUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListOTAUpdatesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    otaUpdateStatus: t.Optional(
      t.UnionEnum(
        [
          'CREATE_PENDING',
          'CREATE_IN_PROGRESS',
          'CREATE_COMPLETE',
          'CREATE_FAILED',
          'DELETE_IN_PROGRESS',
          'DELETE_FAILED',
        ],
        { default: undefined },
      ),
    ),
  }),
  ListOTAUpdatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type OtaupdatesModel = {
  [k in keyof typeof OtaupdatesModel]: UnwrapSchema<(typeof OtaupdatesModel)[k]>
}
