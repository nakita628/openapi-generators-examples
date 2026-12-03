import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectTemplatesRouter = t.router({
  getProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      type({
        project_template_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'color' | 'description' | 'html_description' | 'name' | 'owner' | 'public' | 'requested_dates' | 'requested_dates.description' | 'requested_dates.name' | 'requested_roles' | 'requested_roles.name' | 'team' | 'team.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': ProjectTemplateResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectTemplatesProjectTemplateGid: t.procedure
    .input(type({ project_template_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'workspace?': 'string',
        'team?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'color' | 'description' | 'html_description' | 'name' | 'offset' | 'owner' | 'path' | 'public' | 'requested_dates' | 'requested_dates.description' | 'requested_dates.name' | 'requested_roles' | 'requested_roles.name' | 'team' | 'team.name' | 'uri'",
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(ProjectTemplateCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      type({
        project_template_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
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
          ),
        ).array(),
        'data?': ProjectTemplateInstantiateProjectRequestSchema,
      }),
    )
    .output(type({ 'data?': JobCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
