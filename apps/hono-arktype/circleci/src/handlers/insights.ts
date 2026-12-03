import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'query',
      type({
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        'branches?': type({}),
        'workflow-names?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/pages/:project-slug/summary',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'json',
      type({
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ).describe(
          'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
        ),
        'branches?': type('string[]').describe(
          "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
        ),
        'workflow-names?': type('string[]').describe(
          'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
        ),
      }).describe('Filters for the project summary metrics and trends.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    sValidator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    sValidator(
      'query',
      type({
        'branch?': 'string',
        'granularity?': "'daily' | 'hourly'",
        'start-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:org-slug/summary',
    sValidator('param', type({ 'org-slug': 'string' })),
    sValidator(
      'query',
      type({
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        'project-names?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/branches',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator('query', type({ 'workflow-name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    sValidator('param', type({ 'project-slug': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows',
    sValidator('param', type({ 'project-slug': 'string' })),
    sValidator(
      'query',
      type({
        'page-token?': 'string',
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    sValidator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    sValidator(
      'query',
      type({
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
        'page-token?': 'string',
        'start-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    sValidator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    sValidator(
      'query',
      type({
        'page-token?': 'string',
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        'job-name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    sValidator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    sValidator(
      'query',
      type({
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    sValidator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    sValidator(
      'query',
      type({
        'branch?': 'string',
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
