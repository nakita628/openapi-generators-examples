import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateExperimentTemplateStopConditionInputSchema,
  CreateExperimentTemplateTargetInputSchema,
  CreateExperimentTemplateActionInputSchema,
  TagValueSchema,
  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ExperimentTemplateS3LogConfigurationInputSchema,
  LogSchemaVersionSchema,
  UpdateExperimentTemplateStopConditionInputSchema,
  UpdateExperimentTemplateTargetInputSchema,
  UpdateExperimentTemplateActionInputItemSchema,
} from '../components'

export const experimentTemplatesHandler = new Hono()
  .get(
    '/experimentTemplates',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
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
    sValidator(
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
