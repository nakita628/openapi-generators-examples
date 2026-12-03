import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectTemplateInstantiateProjectRequestSchema } from '../components'

export const projectTemplatesHandler = new Hono()
  .get(
    '/project_templates/:project_template_gid',
    sValidator('param', z.object({ project_template_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'color',
                'description',
                'html_description',
                'name',
                'owner',
                'public',
                'requested_dates',
                'requested_dates.description',
                'requested_dates.name',
                'requested_roles',
                'requested_roles.name',
                'team',
                'team.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_templates/:project_template_gid',
    sValidator('param', z.object({ project_template_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project_templates',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'color',
                'description',
                'html_description',
                'name',
                'offset',
                'owner',
                'path',
                'public',
                'requested_dates',
                'requested_dates.description',
                'requested_dates.name',
                'requested_roles',
                'requested_roles.name',
                'team',
                'team.name',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project_templates/:project_template_gid/instantiateProject',
    sValidator('param', z.object({ project_template_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'dates_rollup_progress',
                'dates_rollup_progress.total_tasks',
                'dates_rollup_progress.updated_tasks',
                'new_graph_export',
                'new_graph_export.completed_at',
                'new_graph_export.created_at',
                'new_graph_export.download_url',
                'new_portfolio',
                'new_portfolio.name',
                'new_portfolio.resource_subtype',
                'new_project',
                'new_project.name',
                'new_project.resource_subtype',
                'new_project_template',
                'new_project_template.name',
                'new_resource_export',
                'new_resource_export.completed_at',
                'new_resource_export.created_at',
                'new_resource_export.download_url',
                'new_task',
                'new_task.created_by',
                'new_task.name',
                'new_task.resource_subtype',
                'resource_subtype',
                'status',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ data: ProjectTemplateInstantiateProjectRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
