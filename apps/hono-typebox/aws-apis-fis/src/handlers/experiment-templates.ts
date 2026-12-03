import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ pattern: '[\\S]+', minLength: 1, maxLength: 1024 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/experimentTemplates',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.String({
          pattern: '[\\S]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
        description: Type.String({
          pattern: '[\\s\\S]+',
          maxLength: 512,
          description: 'A description for the experiment template.',
        }),
        stopConditions: Type.Array(CreateExperimentTemplateStopConditionInputSchema, {
          description: 'The stop conditions.',
        }),
        targets: Type.Optional(
          Type.Record(Type.String(), CreateExperimentTemplateTargetInputSchema, {
            description: 'The targets for the experiment.',
          }),
        ),
        actions: Type.Record(Type.String(), CreateExperimentTemplateActionInputSchema, {
          description: 'The actions for the experiment.',
        }),
        roleArn: Type.String({
          pattern: '[\\S]+',
          minLength: 20,
          maxLength: 2048,
          description:
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            maxProperties: 50,
            description: 'The tags to apply to the experiment template.',
          }),
        ),
        logConfiguration: Type.Optional(
          Type.Object(
            {
              cloudWatchLogsConfiguration: Type.Optional(
                Type.Intersect([
                  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                  Type.Any({
                    description:
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                  }),
                ]),
              ),
              s3Configuration: Type.Optional(
                Type.Intersect([
                  ExperimentTemplateS3LogConfigurationInputSchema,
                  Type.Any({
                    description: 'The configuration for experiment logging to Amazon S3.',
                  }),
                ]),
              ),
              logSchemaVersion: Type.Optional(
                Type.Intersect([
                  LogSchemaVersionSchema,
                  Type.Any({ description: 'The schema version.' }),
                ]),
              ),
            },
            { description: 'Specifies the configuration for experiment logging.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/experimentTemplates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '[\\S]+', maxLength: 64 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/experimentTemplates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '[\\S]+', maxLength: 64 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/experimentTemplates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '[\\S]+', maxLength: 64 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]+',
            maxLength: 512,
            description: 'A description for the template.',
          }),
        ),
        stopConditions: Type.Optional(
          Type.Array(UpdateExperimentTemplateStopConditionInputSchema, {
            description: 'The stop conditions for the experiment.',
          }),
        ),
        targets: Type.Optional(
          Type.Record(Type.String(), UpdateExperimentTemplateTargetInputSchema, {
            description: 'The targets for the experiment.',
          }),
        ),
        actions: Type.Optional(
          Type.Record(Type.String(), UpdateExperimentTemplateActionInputItemSchema, {
            description: 'The actions for the experiment.',
          }),
        ),
        roleArn: Type.Optional(
          Type.String({
            pattern: '[\\S]+',
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          }),
        ),
        logConfiguration: Type.Optional(
          Type.Object(
            {
              cloudWatchLogsConfiguration: Type.Optional(
                Type.Intersect([
                  ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
                  Type.Any({
                    description:
                      'The configuration for experiment logging to Amazon CloudWatch Logs.',
                  }),
                ]),
              ),
              s3Configuration: Type.Optional(
                Type.Intersect([
                  ExperimentTemplateS3LogConfigurationInputSchema,
                  Type.Any({
                    description: 'The configuration for experiment logging to Amazon S3.',
                  }),
                ]),
              ),
              logSchemaVersion: Type.Optional(
                Type.Intersect([
                  LogSchemaVersionSchema,
                  Type.Any({ description: 'The schema version.' }),
                ]),
              ),
            },
            { description: 'Specifies the configuration for experiment logging.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
