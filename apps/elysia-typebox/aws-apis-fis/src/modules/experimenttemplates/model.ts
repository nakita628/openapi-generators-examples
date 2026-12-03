import { t, type UnwrapSchema } from 'elysia'
import {
  CreateExperimentTemplateActionInputSchema,
  CreateExperimentTemplateStopConditionInputSchema,
  CreateExperimentTemplateTargetInputSchema,
  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ExperimentTemplateS3LogConfigurationInputSchema,
  LogSchemaVersionSchema,
  TagValueSchema,
  UpdateExperimentTemplateActionInputItemSchema,
  UpdateExperimentTemplateStopConditionInputSchema,
  UpdateExperimentTemplateTargetInputSchema,
} from '../../components/schemas'

export const ExperimenttemplatesModel = {
  ListExperimentTemplatesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ pattern: '[\\S]+', minLength: 1, maxLength: 1024 })),
  }),
  ListExperimentTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateExperimentTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateExperimentTemplateBody: t.Object({
    clientToken: t.String({
      pattern: '[\\S]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    }),
    description: t.String({
      pattern: '[\\s\\S]+',
      maxLength: 512,
      description: 'A description for the experiment template.',
    }),
    stopConditions: t.Array(CreateExperimentTemplateStopConditionInputSchema, {
      description: 'The stop conditions.',
    }),
    targets: t.Optional(
      t.Record(t.String(), CreateExperimentTemplateTargetInputSchema, {
        description: 'The targets for the experiment.',
      }),
    ),
    actions: t.Record(t.String(), CreateExperimentTemplateActionInputSchema, {
      description: 'The actions for the experiment.',
    }),
    roleArn: t.String({
      pattern: '[\\S]+',
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        maxProperties: 50,
        description: 'The tags to apply to the experiment template.',
      }),
    ),
    logConfiguration: t.Optional(
      t.Object(
        {
          cloudWatchLogsConfiguration: t.Optional(
            t.Intersect([ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema, t.Unknown()]),
          ),
          s3Configuration: t.Optional(
            t.Intersect([ExperimentTemplateS3LogConfigurationInputSchema, t.Unknown()]),
          ),
          logSchemaVersion: t.Optional(t.Intersect([LogSchemaVersionSchema, t.Unknown()])),
        },
        { description: 'Specifies the configuration for experiment logging.' },
      ),
    ),
  }),
  GetExperimentTemplateParams: t.Object({ id: t.String({ pattern: '[\\S]+', maxLength: 64 }) }),
  GetExperimentTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteExperimentTemplateParams: t.Object({ id: t.String({ pattern: '[\\S]+', maxLength: 64 }) }),
  DeleteExperimentTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExperimentTemplateParams: t.Object({ id: t.String({ pattern: '[\\S]+', maxLength: 64 }) }),
  UpdateExperimentTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExperimentTemplateBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '[\\s\\S]+',
        maxLength: 512,
        description: 'A description for the template.',
      }),
    ),
    stopConditions: t.Optional(
      t.Array(UpdateExperimentTemplateStopConditionInputSchema, {
        description: 'The stop conditions for the experiment.',
      }),
    ),
    targets: t.Optional(
      t.Record(t.String(), UpdateExperimentTemplateTargetInputSchema, {
        description: 'The targets for the experiment.',
      }),
    ),
    actions: t.Optional(
      t.Record(t.String(), UpdateExperimentTemplateActionInputItemSchema, {
        description: 'The actions for the experiment.',
      }),
    ),
    roleArn: t.Optional(
      t.String({
        pattern: '[\\S]+',
        minLength: 20,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
      }),
    ),
    logConfiguration: t.Optional(
      t.Object(
        {
          cloudWatchLogsConfiguration: t.Optional(
            t.Intersect([ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema, t.Unknown()]),
          ),
          s3Configuration: t.Optional(
            t.Intersect([ExperimentTemplateS3LogConfigurationInputSchema, t.Unknown()]),
          ),
          logSchemaVersion: t.Optional(t.Intersect([LogSchemaVersionSchema, t.Unknown()])),
        },
        { description: 'Specifies the configuration for experiment logging.' },
      ),
    ),
  }),
} as const

export type ExperimenttemplatesModel = {
  [k in keyof typeof ExperimenttemplatesModel]: UnwrapSchema<(typeof ExperimenttemplatesModel)[k]>
}
