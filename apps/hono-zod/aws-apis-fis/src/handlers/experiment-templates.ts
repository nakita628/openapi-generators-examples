import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post(
    '/experimentTemplates',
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
    sValidator('param', z.object({ id: z.string().regex(/[\S]+/).max(64) })),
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
  .delete(
    '/experimentTemplates/:id',
    sValidator('param', z.object({ id: z.string().regex(/[\S]+/).max(64) })),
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
    '/experimentTemplates/:id',
    sValidator('param', z.object({ id: z.string().regex(/[\S]+/).max(64) })),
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
