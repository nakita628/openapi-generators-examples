import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ProjectSettingsSchema, TriggerPipelineRequestSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator('query', v.partial(v.object({ digest: v.picklist(['sha256', 'md5']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'json',
      v.object({
        type: v.pipe(
          v.picklist(['user-key', 'deploy-key']),
          v.description(
            'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
          ),
          v.metadata({ examples: ['deploy-key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator('param', v.object({ 'project-slug': v.string(), fingerprint: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    sValidator('param', v.object({ 'project-slug': v.string(), fingerprint: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the environment variable.'),
            v.metadata({ examples: ['foo'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable.'),
            v.metadata({ examples: ['xxxx1234'] }),
          ),
        }),
        v.description('An environment variable request requires a name and a value'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    sValidator('param', v.object({ 'project-slug': v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    sValidator('param', v.object({ 'project-slug': v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    sValidator('param', v.object({ 'job-number': v.any(), 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator('query', v.partial(v.object({ branch: v.string(), 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            branch: v.pipe(
              v.string(),
              v.description(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              v.metadata({ examples: ['feature/design-new-api'] }),
            ),
            tag: v.pipe(
              v.string(),
              v.description(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              v.metadata({ examples: ['v3.1.4159'] }),
            ),
            parameters: v.pipe(
              v.record(
                v.string(),
                v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
              ),
              v.description(
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              ),
              v.metadata({ examples: [{ deploy_prod: true }] }),
            ),
          }),
        ),
        v.description('The information you can supply when triggering a pipeline.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator('query', v.partial(v.object({ 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    sValidator('param', v.object({ 'project-slug': v.string(), 'pipeline-number': v.any() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator('query', v.partial(v.object({ 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the schedule.')),
          timetable: v.pipe(
            v.union([
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-week': v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
                'days-of-month': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-month': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
                'days-of-week': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
            ]),
            v.description('Timetable that specifies when a schedule triggers.'),
          ),
          'attribution-actor': v.pipe(
            v.picklist(['current', 'system']),
            v.description('The attribution-actor of the scheduled pipeline.'),
            v.metadata({ examples: ['current'] }),
          ),
          parameters: v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('Description of the schedule.')),
          ),
        }),
        v.description('The parameters for a create schedule request'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    sValidator(
      'param',
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    ),
    sValidator('json', ProjectSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    sValidator(
      'param',
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    ),
    sValidator('json', TriggerPipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
