import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        clientToken: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        description: type('string')
          .and(/[\s\S]+/)
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('A description for the experiment template.'),
        stopConditions: type(CreateExperimentTemplateStopConditionInputSchema)
          .array()
          .describe('The stop conditions.'),
        'targets?': type({ '[string]': CreateExperimentTemplateTargetInputSchema }).describe(
          'The targets for the experiment.',
        ),
        actions: type({ '[string]': CreateExperimentTemplateActionInputSchema }).describe(
          'The actions for the experiment.',
        ),
        roleArn: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to apply to the experiment template.',
        ),
        'logConfiguration?': type({
          'cloudWatchLogsConfiguration?': type(
            ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
          ).and(
            type('unknown').describe(
              'The configuration for experiment logging to Amazon CloudWatch Logs.',
            ),
          ),
          's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
            type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
          ),
          'logSchemaVersion?': type(LogSchemaVersionSchema).and(
            type('unknown').describe('The schema version.'),
          ),
        }).describe('Specifies the configuration for experiment logging.'),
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
    validator(
      'param',
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator(
      'param',
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator(
      'param',
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'description?': type('string')
          .and(/[\s\S]+/)
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('A description for the template.'),
        'stopConditions?': type(UpdateExperimentTemplateStopConditionInputSchema)
          .array()
          .describe('The stop conditions for the experiment.'),
        'targets?': type({ '[string]': UpdateExperimentTemplateTargetInputSchema }).describe(
          'The targets for the experiment.',
        ),
        'actions?': type({ '[string]': UpdateExperimentTemplateActionInputItemSchema }).describe(
          'The actions for the experiment.',
        ),
        'roleArn?': type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          ),
        'logConfiguration?': type({
          'cloudWatchLogsConfiguration?': type(
            ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
          ).and(
            type('unknown').describe(
              'The configuration for experiment logging to Amazon CloudWatch Logs.',
            ),
          ),
          's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
            type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
          ),
          'logSchemaVersion?': type(LogSchemaVersionSchema).and(
            type('unknown').describe('The schema version.'),
          ),
        }).describe('Specifies the configuration for experiment logging.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
