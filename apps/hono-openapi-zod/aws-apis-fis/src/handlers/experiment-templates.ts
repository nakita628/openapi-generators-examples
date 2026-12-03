import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateExperimentTemplateResponseSchema,
  CreateExperimentTemplateStopConditionInputSchema,
  CreateExperimentTemplateTargetInputSchema,
  CreateExperimentTemplateActionInputSchema,
  TagValueSchema,
  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ExperimentTemplateS3LogConfigurationInputSchema,
  LogSchemaVersionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  DeleteExperimentTemplateResponseSchema,
  GetExperimentTemplateResponseSchema,
  ListExperimentTemplatesResponseSchema,
  UpdateExperimentTemplateResponseSchema,
  UpdateExperimentTemplateStopConditionInputSchema,
  UpdateExperimentTemplateTargetInputSchema,
  UpdateExperimentTemplateActionInputItemSchema,
} from '../components'

export const experimentTemplatesHandler = new Hono()
  .get(
    '/experimentTemplates',
    describeRoute({
      operationId: 'ListExperimentTemplates',
      description: 'Lists your experiment templates.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListExperimentTemplatesResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
      }),
    ),
    validator(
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
  .post(
    '/experimentTemplates',
    describeRoute({
      operationId: 'CreateExperimentTemplate',
      description:
        '<p>Creates an experiment template. </p> <p>An experiment template includes the following components:</p> <ul> <li> <p> <b>Targets</b>: A target can be a specific resource in your Amazon Web Services environment, or one or more resources that match criteria that you specify, for example, resources that have specific tags.</p> </li> <li> <p> <b>Actions</b>: The actions to carry out on the target. You can specify multiple actions, the duration of each action, and when to start each action during an experiment.</p> </li> <li> <p> <b>Stop conditions</b>: If a stop condition is triggered while an experiment is running, the experiment is automatically stopped. You can define a stop condition as a CloudWatch alarm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/experiment-templates.html">Experiment templates</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateExperimentTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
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
    validator(
      'json',
      z.object({
        clientToken: z
          .string()
          .regex(/[\S]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        description: z
          .string()
          .regex(/[\s\S]+/)
          .max(512)
          .meta({ description: 'A description for the experiment template.' }),
        stopConditions: z
          .array(CreateExperimentTemplateStopConditionInputSchema)
          .meta({ description: 'The stop conditions.' }),
        targets: z
          .record(z.string(), CreateExperimentTemplateTargetInputSchema)
          .meta({ description: 'The targets for the experiment.' })
          .exactOptional(),
        actions: z
          .record(z.string(), CreateExperimentTemplateActionInputSchema)
          .meta({ description: 'The actions for the experiment.' }),
        roleArn: z
          .string()
          .regex(/[\S]+/)
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the experiment template.' })
          .exactOptional(),
        logConfiguration: z
          .object({
            cloudWatchLogsConfiguration: z
              .intersection(
                ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                  }),
              )
              .exactOptional(),
            s3Configuration: z
              .intersection(
                ExperimentTemplateS3LogConfigurationInputSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
              )
              .exactOptional(),
            logSchemaVersion: z
              .intersection(
                LogSchemaVersionSchema,
                z.any().meta({ description: 'The schema version.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration for experiment logging.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/experimentTemplates/:id',
    describeRoute({
      operationId: 'GetExperimentTemplate',
      description: 'Gets information about the specified experiment template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetExperimentTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/[\S]+/).max(64) })),
    validator(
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
  .delete(
    '/experimentTemplates/:id',
    describeRoute({
      operationId: 'DeleteExperimentTemplate',
      description: 'Deletes the specified experiment template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteExperimentTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/[\S]+/).max(64) })),
    validator(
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
    '/experimentTemplates/:id',
    describeRoute({
      operationId: 'UpdateExperimentTemplate',
      description: 'Updates the specified experiment template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateExperimentTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/[\S]+/).max(64) })),
    validator(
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
    validator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/[\s\S]+/)
          .max(512)
          .meta({ description: 'A description for the template.' })
          .exactOptional(),
        stopConditions: z
          .array(UpdateExperimentTemplateStopConditionInputSchema)
          .meta({ description: 'The stop conditions for the experiment.' })
          .exactOptional(),
        targets: z
          .record(z.string(), UpdateExperimentTemplateTargetInputSchema)
          .meta({ description: 'The targets for the experiment.' })
          .exactOptional(),
        actions: z
          .record(z.string(), UpdateExperimentTemplateActionInputItemSchema)
          .meta({ description: 'The actions for the experiment.' })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/[\S]+/)
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          })
          .exactOptional(),
        logConfiguration: z
          .object({
            cloudWatchLogsConfiguration: z
              .intersection(
                ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                  }),
              )
              .exactOptional(),
            s3Configuration: z
              .intersection(
                ExperimentTemplateS3LogConfigurationInputSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
              )
              .exactOptional(),
            logSchemaVersion: z
              .intersection(
                LogSchemaVersionSchema,
                z.any().meta({ description: 'The schema version.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the configuration for experiment logging.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
