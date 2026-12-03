import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectSettingsSchema, TriggerPipelineRequestSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator('query', z.object({ digest: z.enum(['sha256', 'md5']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'json',
      z.object({
        type: z
          .enum(['user-key', 'deploy-key'])
          .meta({
            description:
              'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
            examples: ['deploy-key'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator('param', z.object({ 'project-slug': z.string(), fingerprint: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator('param', z.object({ 'project-slug': z.string(), fingerprint: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable.',
              examples: ['xxxx1234'],
            }),
        })
        .meta({ description: 'An environment variable request requires a name and a value' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    sValidator('param', z.object({ 'project-slug': z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    sValidator('param', z.object({ 'project-slug': z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    sValidator('param', z.object({ 'job-number': z.any(), 'project-slug': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'query',
      z.object({ branch: z.string().exactOptional(), 'page-token': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'json',
      z
        .object({
          branch: z
            .string()
            .meta({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              examples: ['feature/design-new-api'],
            })
            .exactOptional(),
          tag: z
            .string()
            .meta({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              examples: ['v3.1.4159'],
            })
            .exactOptional(),
          parameters: z
            .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
            .meta({
              description:
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              examples: [{ deploy_prod: true }],
            })
            .exactOptional(),
        })
        .meta({ description: 'The information you can supply when triggering a pipeline.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator('query', z.object({ 'page-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    sValidator('param', z.object({ 'project-slug': z.string(), 'pipeline-number': z.any() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator('query', z.object({ 'page-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the schedule.' }),
          timetable: z
            .union([
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
            ])
            .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
          'attribution-actor': z
            .enum(['current', 'system'])
            .meta({
              description: 'The attribution-actor of the scheduled pipeline.',
              examples: ['current'],
            }),
          parameters: z
            .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
            .meta({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            }),
          description: z
            .string()
            .meta({ description: 'Description of the schedule.' })
            .exactOptional(),
        })
        .meta({ description: 'The parameters for a create schedule request' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
      }),
    ),
    sValidator('json', ProjectSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
      }),
    ),
    sValidator('json', TriggerPipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
