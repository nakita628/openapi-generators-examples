import { t, type UnwrapSchema } from 'elysia'
import {
  AbortCriteriaListSchema,
  ExpiresInSecSchema,
  ExponentialRolloutRateSchema,
  InProgressTimeoutInMinutesSchema,
  MaintenanceWindowSchema,
  MaxJobExecutionsPerMinSchema,
  RetryCriteriaListSchema,
  RoleArnSchema,
  TagSchema,
} from '../../components/schemas'

export const JobTemplatesModel = {
  DescribeJobTemplateParams: t.Object({
    jobTemplateId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobTemplateParams: t.Object({
    jobTemplateId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  CreateJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobTemplateBody: t.Object({
    jobArn: t.Optional(
      t.String({ description: 'The ARN of the job to use as the basis for the job template.' }),
    ),
    documentSource: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1350,
        description:
          "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
      }),
    ),
    document: t.Optional(
      t.String({
        maxLength: 32768,
        description:
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
      }),
    ),
    description: t.String({
      pattern: '[^\\p{C}]+',
      maxLength: 2028,
      description: 'A description of the job document.',
    }),
    presignedUrlConfig: t.Optional(
      t.Object(
        {
          roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
          expiresInSec: t.Optional(t.Intersect([ExpiresInSecSchema, t.Unknown()])),
        },
        { description: 'Configuration for pre-signed S3 URLs.' },
      ),
    ),
    jobExecutionsRolloutConfig: t.Optional(
      t.Object(
        {
          maximumPerMinute: t.Optional(t.Intersect([MaxJobExecutionsPerMinSchema, t.Unknown()])),
          exponentialRate: t.Optional(t.Intersect([ExponentialRolloutRateSchema, t.Unknown()])),
        },
        { description: 'Allows you to create a staged rollout of a job.' },
      ),
    ),
    abortConfig: t.Optional(
      t.Object(
        { criteriaList: t.Optional(t.Intersect([AbortCriteriaListSchema, t.Unknown()])) },
        { description: 'The criteria that determine when and how a job abort takes place.' },
      ),
    ),
    timeoutConfig: t.Optional(
      t.Object(
        {
          inProgressTimeoutInMinutes: t.Optional(
            t.Intersect([InProgressTimeoutInMinutesSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'Metadata that can be used to manage the job template.' }),
    ),
    jobExecutionsRetryConfig: t.Optional(
      t.Object(
        { criteriaList: t.Optional(t.Intersect([RetryCriteriaListSchema, t.Unknown()])) },
        {
          description:
            'The configuration that determines how many retries are allowed for each failure type for a job.',
        },
      ),
    ),
    maintenanceWindows: t.Optional(
      t.Array(MaintenanceWindowSchema, {
        description:
          'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
      }),
    ),
  }),
  DeleteJobTemplateParams: t.Object({
    jobTemplateId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobTemplatesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListJobTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type JobTemplatesModel = {
  [k in keyof typeof JobTemplatesModel]: UnwrapSchema<(typeof JobTemplatesModel)[k]>
}
