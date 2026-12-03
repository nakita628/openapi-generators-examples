import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  RoleArnSchema,
  TagSchema,
  ExpiresInSecSchema,
  MaxJobExecutionsPerMinSchema,
  ExponentialRolloutRateSchema,
  AbortCriteriaListSchema,
  InProgressTimeoutInMinutesSchema,
  RetryCriteriaListSchema,
  MaintenanceWindowSchema,
} from '../components'

export const jobTemplatesHandler = new Hono()
  .get(
    '/job-templates/:jobTemplateId',
    tbValidator(
      'param',
      Type.Object({
        jobTemplateId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/job-templates/:jobTemplateId',
    tbValidator(
      'param',
      Type.Object({
        jobTemplateId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
      }),
    ),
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
        jobArn: Type.Optional(
          Type.String({
            description: 'The ARN of the job to use as the basis for the job template.',
          }),
        ),
        documentSource: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1350,
            description:
              "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
          }),
        ),
        document: Type.Optional(
          Type.String({
            maxLength: 32768,
            description:
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
          }),
        ),
        description: Type.String({
          pattern: '[^\\p{C}]+',
          maxLength: 2028,
          description: 'A description of the job document.',
        }),
        presignedUrlConfig: Type.Optional(
          Type.Object(
            {
              roleArn: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description:
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                  }),
                ]),
              ),
              expiresInSec: Type.Optional(
                Type.Intersect([
                  ExpiresInSecSchema,
                  Type.Any({
                    description:
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration for pre-signed S3 URLs.' },
          ),
        ),
        jobExecutionsRolloutConfig: Type.Optional(
          Type.Object(
            {
              maximumPerMinute: Type.Optional(
                Type.Intersect([
                  MaxJobExecutionsPerMinSchema,
                  Type.Any({
                    description:
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                  }),
                ]),
              ),
              exponentialRate: Type.Optional(
                Type.Intersect([
                  ExponentialRolloutRateSchema,
                  Type.Any({
                    description:
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                  }),
                ]),
              ),
            },
            { description: 'Allows you to create a staged rollout of a job.' },
          ),
        ),
        abortConfig: Type.Optional(
          Type.Object(
            {
              criteriaList: Type.Optional(
                Type.Intersect([
                  AbortCriteriaListSchema,
                  Type.Any({
                    description:
                      'The list of criteria that determine when and how to abort the job.',
                  }),
                ]),
              ),
            },
            { description: 'The criteria that determine when and how a job abort takes place.' },
          ),
        ),
        timeoutConfig: Type.Optional(
          Type.Object(
            {
              inProgressTimeoutInMinutes: Type.Optional(
                Type.Intersect([
                  InProgressTimeoutInMinutesSchema,
                  Type.Any({
                    description:
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'Metadata that can be used to manage the job template.',
          }),
        ),
        jobExecutionsRetryConfig: Type.Optional(
          Type.Object(
            {
              criteriaList: Type.Optional(
                Type.Intersect([
                  RetryCriteriaListSchema,
                  Type.Any({
                    description:
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The configuration that determines how many retries are allowed for each failure type for a job.',
            },
          ),
        ),
        maintenanceWindows: Type.Optional(
          Type.Array(MaintenanceWindowSchema, {
            description:
              'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/job-templates/:jobTemplateId',
    tbValidator(
      'param',
      Type.Object({
        jobTemplateId: Type.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/job-templates',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
