import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TargetArnSchema,
  RoleArnSchema,
  TagSchema,
  ExpiresInSecSchema,
  MaxJobExecutionsPerMinSchema,
  ExponentialRolloutRateSchema,
  AbortCriteriaListSchema,
  InProgressTimeoutInMinutesSchema,
  RetryCriteriaListSchema,
  ParameterValueSchema,
  StringDateTimeSchema,
  JobEndBehaviorSchema,
  MaintenanceWindowsSchema,
} from '../components'

export const jobsHandler = new Hono()
  .post(
    '/jobs/:jobId/targets',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
        targets: z
          .array(TargetArnSchema)
          .min(1)
          .meta({ description: 'A list of thing group ARNs that define the targets of the job.' }),
        comment: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({
            description:
              'An optional comment string describing why the job was associated with the targets.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/cancel',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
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
        reasonCode: z
          .string()
          .regex(/[\p{Upper}\p{Digit}_]+/u)
          .max(128)
          .meta({
            description: '(Optional)A reason code string that explains why the job was canceled.',
          })
          .exactOptional(),
        comment: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'An optional comment string describing why the job was canceled.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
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
    '/jobs/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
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
        targets: z
          .array(TargetArnSchema)
          .min(1)
          .meta({
            description: 'A list of things and thing groups to which the job should be sent.',
          }),
        documentSource: z
          .string()
          .min(1)
          .max(1350)
          .meta({
            description:
              "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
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
          .meta({ description: 'A short text description of the job.' })
          .exactOptional(),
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
        targetSelection: z
          .enum(['CONTINUOUS', 'SNAPSHOT'])
          .meta({
            description:
              '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
          })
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
          .meta({ description: 'Metadata which can be used to manage the job.' })
          .exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .meta({
            description:
              '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
          })
          .exactOptional(),
        jobTemplateArn: z
          .string()
          .regex(/^arn:[!-~]+$/)
          .min(1)
          .max(1600)
          .meta({ description: 'The ARN of the job template used to create the job.' })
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
        documentParameters: z
          .record(z.string(), ParameterValueSchema)
          .meta({
            description:
              "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
          })
          .exactOptional(),
        schedulingConfig: z
          .object({
            startTime: z
              .intersection(
                StringDateTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
                  }),
              )
              .exactOptional(),
            endTime: z
              .intersection(
                StringDateTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
                  }),
              )
              .exactOptional(),
            endBehavior: z
              .intersection(
                JobEndBehaviorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
                  }),
              )
              .exactOptional(),
            maintenanceWindows: z
              .intersection(
                MaintenanceWindowsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jobs/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
  .patch(
    '/jobs/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A short text description of the job.' })
          .exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/job-document',
    sValidator(
      'param',
      z.object({
        jobId: z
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
    '/jobs/:jobId/things',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z
          .enum([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ])
          .exactOptional(),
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
  .get(
    '/jobs',
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED'])
          .exactOptional(),
        targetSelection: z.enum(['CONTINUOUS', 'SNAPSHOT']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        thingGroupId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
