import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateExperimentTemplateActionInputSchema,
  CreateExperimentTemplateResponseSchema,
  CreateExperimentTemplateStopConditionInputSchema,
  CreateExperimentTemplateTargetInputSchema,
  DeleteExperimentTemplateResponseSchema,
  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ExperimentTemplateS3LogConfigurationInputSchema,
  GetExperimentTemplateResponseSchema,
  ListExperimentTemplatesResponseSchema,
  LogSchemaVersionSchema,
  TagValueSchema,
  UpdateExperimentTemplateActionInputItemSchema,
  UpdateExperimentTemplateResponseSchema,
  UpdateExperimentTemplateStopConditionInputSchema,
  UpdateExperimentTemplateTargetInputSchema,
} from '../components'

const t = initTRPC.create()

export const experimentTemplatesRouter = t.router({
  getExperimentTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListExperimentTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExperimentTemplates: t.procedure
    .input(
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
    )
    .output(CreateExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExperimentTemplatesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetExperimentTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExperimentTemplatesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExperimentTemplatesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
    )
    .output(UpdateExperimentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
