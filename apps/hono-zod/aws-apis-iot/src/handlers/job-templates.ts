import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({
        jobTemplateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/job-templates/:jobTemplateId',
    sValidator(
      'param',
      z.object({
        jobTemplateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        jobArn: z
          .string()
          .meta({ description: 'The ARN of the job to use as the basis for the job template.' })
          .exactOptional(),
        documentSource: z
          .string()
          .min(1)
          .max(1350)
          .meta({
            description:
              "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
          })
          .exactOptional(),
        document: z
          .string()
          .max(32768)
          .meta({
            description:
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A description of the job document.' }),
        presignedUrlConfig: z
          .object({
            roleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                  }),
              )
              .exactOptional(),
            expiresInSec: z
              .intersection(
                ExpiresInSecSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration for pre-signed S3 URLs.' })
          .exactOptional(),
        jobExecutionsRolloutConfig: z
          .object({
            maximumPerMinute: z
              .intersection(
                MaxJobExecutionsPerMinSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                  }),
              )
              .exactOptional(),
            exponentialRate: z
              .intersection(
                ExponentialRolloutRateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Allows you to create a staged rollout of a job.' })
          .exactOptional(),
        abortConfig: z
          .object({
            criteriaList: z
              .intersection(
                AbortCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determine when and how to abort the job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The criteria that determine when and how a job abort takes place.',
          })
          .exactOptional(),
        timeoutConfig: z
          .object({
            inProgressTimeoutInMinutes: z
              .intersection(
                InProgressTimeoutInMinutesSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the job template.' })
          .exactOptional(),
        jobExecutionsRetryConfig: z
          .object({
            criteriaList: z
              .intersection(
                RetryCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration that determines how many retries are allowed for each failure type for a job.',
          })
          .exactOptional(),
        maintenanceWindows: z
          .array(MaintenanceWindowSchema)
          .meta({
            description:
              'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/job-templates/:jobTemplateId',
    sValidator(
      'param',
      z.object({
        jobTemplateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/job-templates',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
