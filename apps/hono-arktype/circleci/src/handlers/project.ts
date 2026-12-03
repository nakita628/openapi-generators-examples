import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ProjectSettingsSchema, TriggerPipelineRequestSchema } from '../components'

export const projectHandler = new Hono()
  .get('/project/:project-slug', sValidator('param', type({ 'project-slug': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/project/:project-slug',
    sValidator('param', type({ 'project-slug': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator('query', type({ 'digest?': "'sha256' | 'md5'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'json',
      type({
        type: type("'user-key' | 'deploy-key'").describe(
          'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator('param', type({ 'project-slug': 'string', fingerprint: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator('param', type({ 'project-slug': 'string', fingerprint: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    sValidator('param', type({ 'project-slug': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
      }).describe('An environment variable request requires a name and a value'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    sValidator('param', type({ 'project-slug': 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    sValidator('param', type({ 'project-slug': 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    sValidator('param', type({ 'job-number': 'unknown', 'project-slug': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator('query', type({ 'branch?': 'string', 'page-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'json',
      type({
        'branch?': type('string').describe(
          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
        ),
        'tag?': type('string').describe(
          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
        ),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
      }).describe('The information you can supply when triggering a pipeline.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator('query', type({ 'page-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    sValidator('param', type({ 'project-slug': 'string', 'pipeline-number': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator('query', type({ 'page-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'attribution-actor': type("'current' | 'system'").describe(
          'The attribution-actor of the scheduled pipeline.',
        ),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        'description?': type('string').describe('Description of the schedule.'),
      }).describe('The parameters for a create schedule request'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      type({
        provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
        organization: 'string',
        project: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      type({
        provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
        organization: 'string',
        project: 'string',
      }),
    ),
    sValidator('json', ProjectSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    sValidator(
      'param',
      type({
        provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
        organization: 'string',
        project: 'string',
      }),
    ),
    sValidator('json', TriggerPipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
