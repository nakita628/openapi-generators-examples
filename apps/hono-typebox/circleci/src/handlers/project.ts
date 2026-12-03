import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ProjectSettingsSchema, TriggerPipelineRequestSchema } from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        digest: Type.Optional(Type.Union([Type.Literal('sha256'), Type.Literal('md5')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        type: Type.Union([Type.Literal('user-key'), Type.Literal('deploy-key')], {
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
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), fingerprint: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), fingerprint: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description: 'The name of the environment variable.',
            examples: ['foo'],
          }),
          value: Type.String({
            description: 'The value of the environment variable.',
            examples: ['xxxx1234'],
          }),
        },
        { description: 'An environment variable request requires a name and a value' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    tbValidator('param', Type.Object({ 'project-slug': Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    tbValidator('param', Type.Object({ 'project-slug': Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    tbValidator('param', Type.Object({ 'job-number': Type.Any(), 'project-slug': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        branch: Type.Optional(Type.String()),
        'page-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          branch: Type.Optional(
            Type.String({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              examples: ['feature/design-new-api'],
            }),
          ),
          tag: Type.Optional(
            Type.String({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              examples: ['v3.1.4159'],
            }),
          ),
          parameters: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
              {
                description:
                  'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
                examples: [{ deploy_prod: true }],
              },
            ),
          ),
        },
        { description: 'The information you can supply when triggering a pipeline.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator('query', Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), 'pipeline-number': Type.Any() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator('query', Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the schedule.' }),
          timetable: Type.Union(
            [
              Type.Object({
                'per-hour': Type.Integer({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                }),
                'hours-of-day': Type.Array(
                  Type.Integer({
                    description: 'Hour in a day in UTC, value must be between 0 and 24',
                  }),
                  { description: 'Hours in a day in which the schedule triggers.' },
                ),
                'days-of-week': Type.Array(
                  Type.Union(
                    [
                      Type.Literal('TUE'),
                      Type.Literal('SAT'),
                      Type.Literal('SUN'),
                      Type.Literal('MON'),
                      Type.Literal('THU'),
                      Type.Literal('WED'),
                      Type.Literal('FRI'),
                    ],
                    { description: 'Day in a week, in three letters format' },
                  ),
                  { description: 'Days in a week in which the schedule triggers.' },
                ),
                'days-of-month': Type.Optional(
                  Type.Array(Type.Integer({ description: 'Day in a month, between 1 and 31.' }), {
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                ),
                months: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('MAR'),
                        Type.Literal('NOV'),
                        Type.Literal('DEC'),
                        Type.Literal('JUN'),
                        Type.Literal('MAY'),
                        Type.Literal('OCT'),
                        Type.Literal('FEB'),
                        Type.Literal('APR'),
                        Type.Literal('SEP'),
                        Type.Literal('AUG'),
                        Type.Literal('JAN'),
                        Type.Literal('JUL'),
                      ],
                      { description: 'Month, in three letters format.' },
                    ),
                    { description: 'Months in which the schedule triggers.' },
                  ),
                ),
              }),
              Type.Object({
                'per-hour': Type.Integer({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                }),
                'hours-of-day': Type.Array(
                  Type.Integer({
                    description: 'Hour in a day in UTC, value must be between 0 and 24',
                  }),
                  { description: 'Hours in a day in which the schedule triggers.' },
                ),
                'days-of-month': Type.Array(
                  Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                  {
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  },
                ),
                'days-of-week': Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('TUE'),
                        Type.Literal('SAT'),
                        Type.Literal('SUN'),
                        Type.Literal('MON'),
                        Type.Literal('THU'),
                        Type.Literal('WED'),
                        Type.Literal('FRI'),
                      ],
                      { description: 'Day in a week, in three letters format' },
                    ),
                    { description: 'Days in a week in which the schedule triggers.' },
                  ),
                ),
                months: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('MAR'),
                        Type.Literal('NOV'),
                        Type.Literal('DEC'),
                        Type.Literal('JUN'),
                        Type.Literal('MAY'),
                        Type.Literal('OCT'),
                        Type.Literal('FEB'),
                        Type.Literal('APR'),
                        Type.Literal('SEP'),
                        Type.Literal('AUG'),
                        Type.Literal('JAN'),
                        Type.Literal('JUL'),
                      ],
                      { description: 'Month, in three letters format.' },
                    ),
                    { description: 'Months in which the schedule triggers.' },
                  ),
                ),
              }),
            ],
            { description: 'Timetable that specifies when a schedule triggers.' },
          ),
          'attribution-actor': Type.Union([Type.Literal('current'), Type.Literal('system')], {
            description: 'The attribution-actor of the scheduled pipeline.',
            examples: ['current'],
          }),
          parameters: Type.Record(
            Type.String(),
            Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
            {
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            },
          ),
          description: Type.Optional(Type.String({ description: 'Description of the schedule.' })),
        },
        { description: 'The parameters for a create schedule request' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('github'),
          Type.Literal('gh'),
          Type.Literal('bitbucket'),
          Type.Literal('bb'),
          Type.Literal('circleci'),
        ]),
        organization: Type.String(),
        project: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('github'),
          Type.Literal('gh'),
          Type.Literal('bitbucket'),
          Type.Literal('bb'),
          Type.Literal('circleci'),
        ]),
        organization: Type.String(),
        project: Type.String(),
      }),
    ),
    tbValidator('json', ProjectSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('github'),
          Type.Literal('gh'),
          Type.Literal('bitbucket'),
          Type.Literal('bb'),
          Type.Literal('circleci'),
        ]),
        organization: Type.String(),
        project: Type.String(),
      }),
    ),
    tbValidator('json', TriggerPipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
