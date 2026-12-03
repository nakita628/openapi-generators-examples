import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  RoleArnSchema,
  TagSchema,
  ExpiresInSecSchema,
  MaxJobExecutionsPerMinSchema,
  ExponentialRolloutRateSchema,
  AbortCriteriaListSchema,
  InProgressTimeoutInMinutesSchema,
  RetryCriteriaListSchema,
  CreateJobTemplateResponseSchema,
  MaintenanceWindowSchema,
  ConflictExceptionSchema,
  DescribeJobTemplateResponseSchema,
  ListJobTemplatesResponseSchema,
} from '../components'

export const jobTemplatesHandler = new Hono()
  .get(
    '/job-templates/:jobTemplateId',
    describeRoute({
      operationId: 'DescribeJobTemplate',
      description: 'Returns information about a job template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeJobTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        jobTemplateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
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
  .put(
    '/job-templates/:jobTemplateId',
    describeRoute({
      operationId: 'CreateJobTemplate',
      description:
        '<p>Creates a job template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateJobTemplate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateJobTemplateResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        jobTemplateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        jobArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the job to use as the basis for the job template.'),
          ),
        ),
        documentSource: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350)),
            v.description(
              "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
            ),
          ),
        ),
        document: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32768)),
            v.description(
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
            ),
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
          v.description('A description of the job document.'),
        ),
        presignedUrlConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                    ),
                  ),
                ]),
                expiresInSec: v.intersect([
                  ExpiresInSecSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration for pre-signed S3 URLs.'),
          ),
        ),
        jobExecutionsRolloutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maximumPerMinute: v.intersect([
                  MaxJobExecutionsPerMinSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                    ),
                  ),
                ]),
                exponentialRate: v.intersect([
                  ExponentialRolloutRateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Allows you to create a staged rollout of a job.'),
          ),
        ),
        abortConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  AbortCriteriaListSchema,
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
        timeoutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inProgressTimeoutInMinutes: v.intersect([
                  InProgressTimeoutInMinutesSchema,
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
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the job template.'),
          ),
        ),
        jobExecutionsRetryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  RetryCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configuration that determines how many retries are allowed for each failure type for a job.',
            ),
          ),
        ),
        maintenanceWindows: v.optional(
          v.pipe(
            v.array(MaintenanceWindowSchema),
            v.description(
              'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/job-templates/:jobTemplateId',
    describeRoute({
      operationId: 'DeleteJobTemplate',
      description: 'Deletes the specified job template.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        jobTemplateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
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
    '/job-templates',
    describeRoute({
      operationId: 'ListJobTemplates',
      description:
        '<p>Returns a list of job templates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobTemplates</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListJobTemplatesResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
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
        }),
      ),
    ),
    validator(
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
