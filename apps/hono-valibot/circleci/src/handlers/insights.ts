import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          branches: v.object({}),
          'workflow-names': v.object({}),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/pages/:project-slug/summary',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            'reporting-window': v.pipe(
              v.picklist([
                'last-7-days',
                'last-90-days',
                'last-24-hours',
                'last-30-days',
                'last-60-days',
              ]),
              v.description(
                'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
              ),
              v.metadata({ examples: ['last-90-days'] }),
            ),
            branches: v.pipe(
              v.array(v.string()),
              v.description(
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              ),
              v.metadata({ examples: [['main', 'feature']] }),
            ),
            'workflow-names': v.pipe(
              v.array(v.string()),
              v.description(
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              ),
              v.metadata({ examples: [['build', 'test-and-deploy']] }),
            ),
          }),
        ),
        v.description('Filters for the project summary metrics and trends.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    sValidator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          branch: v.string(),
          granularity: v.picklist(['daily', 'hourly']),
          'start-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'end-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:org-slug/summary',
    sValidator('param', v.object({ 'org-slug': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          'project-names': v.object({}),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/branches',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator('query', v.partial(v.object({ 'workflow-name': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows',
    sValidator('param', v.object({ 'project-slug': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'page-token': v.string(),
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    sValidator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
          'page-token': v.string(),
          'start-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'end-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    sValidator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'page-token': v.string(),
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          'job-name': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    sValidator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    sValidator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          branch: v.string(),
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
