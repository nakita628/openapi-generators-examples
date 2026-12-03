import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  TargetSchema,
  ProtocolSchema,
  MaximumPerMinuteSchema,
  AwsJobExponentialRolloutRateSchema,
  ExpiresInSecondsSchema,
  AwsJobAbortCriteriaListSchema,
  AwsJobTimeoutInProgressTimeoutInMinutesSchema,
  OTAUpdateFileSchema,
  ValueSchema,
} from '../components'

export const otaUpdatesHandler = new Hono()
  .get(
    '/otaUpdates/:otaUpdateId',
    sValidator(
      'param',
      v.object({
        otaUpdateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/otaUpdates/:otaUpdateId',
    sValidator(
      'param',
      v.object({
        otaUpdateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('The description of the OTA update.'),
          ),
        ),
        targets: v.pipe(
          v.pipe(v.array(TargetSchema), v.minLength(1)),
          v.description('The devices targeted to receive OTA updates.'),
        ),
        protocols: v.optional(
          v.pipe(
            v.pipe(v.array(ProtocolSchema), v.minLength(1), v.maxLength(2)),
            v.description(
              'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
            ),
          ),
        ),
        targetSelection: v.optional(
          v.pipe(
            v.picklist(['CONTINUOUS', 'SNAPSHOT']),
            v.description(
              'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
            ),
          ),
        ),
        awsJobExecutionsRolloutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maximumPerMinute: v.intersect([
                  MaximumPerMinuteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of OTA update job executions started per minute.',
                    ),
                  ),
                ]),
                exponentialRate: v.intersect([
                  AwsJobExponentialRolloutRateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration for the rollout of OTA updates.'),
          ),
        ),
        awsJobPresignedUrlConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                expiresInSec: v.intersect([
                  ExpiresInSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
            ),
          ),
        ),
        awsJobAbortConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                abortCriteriaList: v.intersect([
                  AwsJobAbortCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determine when and how to abort the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The criteria that determine when and how a job abort takes place.'),
          ),
        ),
        awsJobTimeoutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inProgressTimeoutInMinutes: v.intersect([
                  AwsJobTimeoutInProgressTimeoutInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
            ),
          ),
        ),
        files: v.pipe(
          v.pipe(v.array(OTAUpdateFileSchema), v.minLength(1)),
          v.description('The files to be streamed by the OTA update.'),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
          ),
        ),
        additionalParameters: v.optional(
          v.pipe(
            v.record(v.string(), ValueSchema),
            v.description('A list of additional OTA update parameters which are name-value pairs.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage updates.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/otaUpdates/:otaUpdateId',
    sValidator(
      'param',
      v.object({
        otaUpdateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          deleteStream: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          forceDeleteAWSJob: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/otaUpdates',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          nextToken: v.string(),
          otaUpdateStatus: v.picklist([
            'CREATE_PENDING',
            'CREATE_IN_PROGRESS',
            'CREATE_COMPLETE',
            'CREATE_FAILED',
            'DELETE_IN_PROGRESS',
            'DELETE_FAILED',
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
