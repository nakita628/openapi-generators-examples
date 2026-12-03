import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProjectSettingsSchema, TriggerPipelineRequestSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ digest: Schema.optionalKey(Schema.Literals(['sha256', 'md5'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['user-key', 'deploy-key']).annotate({
            description:
              'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
            jsonSchemaExamples: ['deploy-key'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, fingerprint: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, fingerprint: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the environment variable.',
            jsonSchemaExamples: ['foo'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the environment variable.',
            jsonSchemaExamples: ['xxxx1234'],
          }),
        }).annotate({ description: 'An environment variable request requires a name and a value' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'job-number': Schema.Unknown, 'project-slug': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              jsonSchemaExamples: ['feature/design-new-api'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              jsonSchemaExamples: ['v3.1.4159'],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
            ).annotate({
              description:
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              jsonSchemaExamples: [{ deploy_prod: true }],
            }),
          ),
        }).annotate({ description: 'The information you can supply when triggering a pipeline.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'pipeline-number': Schema.Unknown }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the schedule.' }),
          timetable: Schema.Union([
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': Schema.Array(
                Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                  description: 'Day in a week, in three letters format',
                }),
              ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day in a month, between 1 and 31.',
                }),
              ).annotate({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
          ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          'attribution-actor': Schema.Literals(['current', 'system']).annotate({
            description: 'The attribution-actor of the scheduled pipeline.',
            jsonSchemaExamples: ['current'],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
          ).annotate({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the schedule.' }),
          ),
        }).annotate({ description: 'The parameters for a create schedule request' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
          organization: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
          organization: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
          organization: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TriggerPipelineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
