import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'reporting-window': Type.Optional(
          Type.Union([
            Type.Literal('last-7-days'),
            Type.Literal('last-90-days'),
            Type.Literal('last-24-hours'),
            Type.Literal('last-30-days'),
            Type.Literal('last-60-days'),
          ]),
        ),
        branches: Type.Optional(Type.Object({})),
        'workflow-names': Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/pages/:project-slug/summary',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          'reporting-window': Type.Optional(
            Type.Union(
              [
                Type.Literal('last-7-days'),
                Type.Literal('last-90-days'),
                Type.Literal('last-24-hours'),
                Type.Literal('last-30-days'),
                Type.Literal('last-60-days'),
              ],
              {
                description:
                  'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
                examples: ['last-90-days'],
              },
            ),
          ),
          branches: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              examples: [['main', 'feature']],
            }),
          ),
          'workflow-names': Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              examples: [['build', 'test-and-deploy']],
            }),
          ),
        },
        { description: 'Filters for the project summary metrics and trends.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        branch: Type.Optional(Type.String()),
        granularity: Type.Optional(Type.Union([Type.Literal('daily'), Type.Literal('hourly')])),
        'start-date': Type.Optional(Type.String({ format: 'date-time' })),
        'end-date': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:org-slug/summary',
    tbValidator('param', Type.Object({ 'org-slug': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'reporting-window': Type.Optional(
          Type.Union([
            Type.Literal('last-7-days'),
            Type.Literal('last-90-days'),
            Type.Literal('last-24-hours'),
            Type.Literal('last-30-days'),
            Type.Literal('last-60-days'),
          ]),
        ),
        'project-names': Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/branches',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator('query', Type.Object({ 'workflow-name': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows',
    tbValidator('param', Type.Object({ 'project-slug': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'page-token': Type.Optional(Type.String()),
        'all-branches': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch: Type.Optional(Type.String()),
        'reporting-window': Type.Optional(
          Type.Union([
            Type.Literal('last-7-days'),
            Type.Literal('last-90-days'),
            Type.Literal('last-24-hours'),
            Type.Literal('last-30-days'),
            Type.Literal('last-60-days'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'all-branches': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch: Type.Optional(Type.String()),
        'page-token': Type.Optional(Type.String()),
        'start-date': Type.Optional(Type.String({ format: 'date-time' })),
        'end-date': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'page-token': Type.Optional(Type.String()),
        'all-branches': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch: Type.Optional(Type.String()),
        'reporting-window': Type.Optional(
          Type.Union([
            Type.Literal('last-7-days'),
            Type.Literal('last-90-days'),
            Type.Literal('last-24-hours'),
            Type.Literal('last-30-days'),
            Type.Literal('last-60-days'),
          ]),
        ),
        'job-name': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'all-branches': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    tbValidator(
      'param',
      Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        branch: Type.Optional(Type.String()),
        'all-branches': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
