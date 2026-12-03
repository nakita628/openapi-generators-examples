import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\S]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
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
  .post(
    '/experimentTemplates',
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
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
          v.description('A description for the experiment template.'),
        ),
        stopConditions: v.pipe(
          v.array(CreateExperimentTemplateStopConditionInputSchema),
          v.description('The stop conditions.'),
        ),
        targets: v.optional(
          v.pipe(
            v.record(v.string(), CreateExperimentTemplateTargetInputSchema),
            v.description('The targets for the experiment.'),
          ),
        ),
        actions: v.pipe(
          v.record(v.string(), CreateExperimentTemplateActionInputSchema),
          v.description('The actions for the experiment.'),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to apply to the experiment template.'),
          ),
        ),
        logConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cloudWatchLogsConfiguration: v.intersect([
                  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                    ),
                  ),
                ]),
                s3Configuration: v.intersect([
                  ExperimentTemplateS3LogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for experiment logging to Amazon S3.'),
                  ),
                ]),
                logSchemaVersion: v.intersect([
                  LogSchemaVersionSchema,
                  v.pipe(v.any(), v.description('The schema version.')),
                ]),
              }),
            ),
            v.description('Specifies the configuration for experiment logging.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/experimentTemplates/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }),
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
  .delete(
    '/experimentTemplates/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }),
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
  .patch(
    '/experimentTemplates/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }),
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
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
            v.description('A description for the template.'),
          ),
          stopConditions: v.pipe(
            v.array(UpdateExperimentTemplateStopConditionInputSchema),
            v.description('The stop conditions for the experiment.'),
          ),
          targets: v.pipe(
            v.record(v.string(), UpdateExperimentTemplateTargetInputSchema),
            v.description('The targets for the experiment.'),
          ),
          actions: v.pipe(
            v.record(v.string(), UpdateExperimentTemplateActionInputItemSchema),
            v.description('The actions for the experiment.'),
          ),
          roleArn: v.pipe(
            v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
            ),
          ),
          logConfiguration: v.pipe(
            v.partial(
              v.object({
                cloudWatchLogsConfiguration: v.intersect([
                  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                    ),
                  ),
                ]),
                s3Configuration: v.intersect([
                  ExperimentTemplateS3LogConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for experiment logging to Amazon S3.'),
                  ),
                ]),
                logSchemaVersion: v.intersect([
                  LogSchemaVersionSchema,
                  v.pipe(v.any(), v.description('The schema version.')),
                ]),
              }),
            ),
            v.description('Specifies the configuration for experiment logging.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
