import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'query',
      z.object({
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        branches: z.object({}).exactOptional(),
        'workflow-names': z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/pages/:project-slug/summary',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'json',
      z
        .object({
          'reporting-window': z
            .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
            .meta({
              description:
                'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
              examples: ['last-90-days'],
            })
            .exactOptional(),
          branches: z
            .array(z.string())
            .meta({
              description:
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              examples: [['main', 'feature']],
            })
            .exactOptional(),
          'workflow-names': z
            .array(z.string())
            .meta({
              description:
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              examples: [['build', 'test-and-deploy']],
            })
            .exactOptional(),
        })
        .meta({ description: 'Filters for the project summary metrics and trends.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    sValidator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    sValidator(
      'query',
      z.object({
        branch: z.string().exactOptional(),
        granularity: z.enum(['daily', 'hourly']).exactOptional(),
        'start-date': z.iso.datetime({ offset: true }).exactOptional(),
        'end-date': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:org-slug/summary',
    sValidator('param', z.object({ 'org-slug': z.string() })),
    sValidator(
      'query',
      z.object({
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        'project-names': z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/branches',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator('query', z.object({ 'workflow-name': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows',
    sValidator('param', z.object({ 'project-slug': z.string() })),
    sValidator(
      'query',
      z.object({
        'page-token': z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    sValidator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    sValidator(
      'query',
      z.object({
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'page-token': z.string().exactOptional(),
        'start-date': z.iso.datetime({ offset: true }).exactOptional(),
        'end-date': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    sValidator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    sValidator(
      'query',
      z.object({
        'page-token': z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        'job-name': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    sValidator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    sValidator(
      'query',
      z.object({
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    sValidator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    sValidator(
      'query',
      z.object({
        branch: z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
