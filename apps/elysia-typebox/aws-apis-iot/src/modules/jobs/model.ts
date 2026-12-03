import { t, type UnwrapSchema } from 'elysia'
import {
  AbortCriteriaListSchema,
  ExpiresInSecSchema,
  ExponentialRolloutRateSchema,
  InProgressTimeoutInMinutesSchema,
  JobEndBehaviorSchema,
  MaintenanceWindowsSchema,
  MaxJobExecutionsPerMinSchema,
  ParameterValueSchema,
  RetryCriteriaListSchema,
  RoleArnSchema,
  StringDateTimeSchema,
  TagSchema,
  TargetArnSchema,
} from '../../components/schemas'

export const JobsModel = {
  AssociateTargetsWithJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  AssociateTargetsWithJobQuery: t.Object({
    namespaceId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+' })),
  }),
  AssociateTargetsWithJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateTargetsWithJobBody: t.Object({
    targets: t.Array(TargetArnSchema, {
      minItems: 1,
      description: 'A list of thing group ARNs that define the targets of the job.',
    }),
    comment: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description:
          'An optional comment string describing why the job was associated with the targets.',
      }),
    ),
  }),
  CancelJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  CancelJobQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  CancelJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobBody: t.Object({
    reasonCode: t.Optional(
      t.String({
        pattern: '[\\p{Upper}\\p{Digit}_]+',
        maxLength: 128,
        description: '(Optional)A reason code string that explains why the job was canceled.',
      }),
    ),
    comment: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description: 'An optional comment string describing why the job was canceled.',
      }),
    ),
  }),
  DescribeJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  CreateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobBody: t.Object({
    targets: t.Array(TargetArnSchema, {
      minItems: 1,
      description: 'A list of things and thing groups to which the job should be sent.',
    }),
    documentSource: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1350,
        description:
          "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
      }),
    ),
    document: t.Optional(
      t.String({
        maxLength: 32768,
        description:
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description: 'A short text description of the job.',
      }),
    ),
    presignedUrlConfig: t.Optional(
      t.Object(
        {
          roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
          expiresInSec: t.Optional(t.Intersect([ExpiresInSecSchema, t.Unknown()])),
        },
        { description: 'Configuration for pre-signed S3 URLs.' },
      ),
    ),
    targetSelection: t.Optional(
      t.UnionEnum(['CONTINUOUS', 'SNAPSHOT'], {
        description:
          '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
        default: undefined,
      }),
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
      t.Array(TagSchema, { description: 'Metadata which can be used to manage the job.' }),
    ),
    namespaceId: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_-]+',
        description:
          '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
      }),
    ),
    jobTemplateArn: t.Optional(
      t.String({
        pattern: '^arn:[!-~]+$',
        minLength: 1,
        maxLength: 1600,
        description: 'The ARN of the job template used to create the job.',
      }),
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
    documentParameters: t.Optional(
      t.Record(t.String(), ParameterValueSchema, {
        description:
          "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
      }),
    ),
    schedulingConfig: t.Optional(
      t.Object(
        {
          startTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
          endTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
          endBehavior: t.Optional(t.Intersect([JobEndBehaviorSchema, t.Unknown()])),
          maintenanceWindows: t.Optional(t.Intersect([MaintenanceWindowsSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
        },
      ),
    ),
  }),
  DeleteJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteJobQuery: t.Object({
    force: t.Optional(t.Boolean()),
    namespaceId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+' })),
  }),
  DeleteJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  UpdateJobQuery: t.Object({ namespaceId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+' })) }),
  UpdateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description: 'A short text description of the job.',
      }),
    ),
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
    jobExecutionsRetryConfig: t.Optional(
      t.Object(
        { criteriaList: t.Optional(t.Intersect([RetryCriteriaListSchema, t.Unknown()])) },
        {
          description:
            'The configuration that determines how many retries are allowed for each failure type for a job.',
        },
      ),
    ),
  }),
  GetJobDocumentParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  GetJobDocumentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobExecutionsForJobParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
  }),
  ListJobExecutionsForJobQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'QUEUED',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'TIMED_OUT',
          'REJECTED',
          'REMOVED',
          'CANCELED',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListJobExecutionsForJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED'], {
        default: undefined,
      }),
    ),
    targetSelection: t.Optional(t.UnionEnum(['CONTINUOUS', 'SNAPSHOT'], { default: undefined })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    thingGroupName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    thingGroupId: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 128 }),
    ),
    namespaceId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+' })),
  }),
  ListJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
