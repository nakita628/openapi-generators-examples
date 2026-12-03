import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  TaskTemplateCompactSchema,
  TaskTemplateInstantiateTaskRequestSchema,
  TaskTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const taskTemplatesRouter = t.router({
  getTaskTemplates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'project?': 'string',
        'opt_fields?': type(
          "'created_at' | 'created_by' | 'name' | 'offset' | 'path' | 'project' | 'template' | 'uri'",
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(TaskTemplateCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTemplatesTaskTemplateGid: t.procedure
    .input(
      type({
        task_template_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_at' | 'created_by' | 'name' | 'project' | 'template'",
        ).array(),
      }),
    )
    .output(type({ 'data?': TaskTemplateResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskTemplatesTaskTemplateGid: t.procedure
    .input(type({ task_template_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskTemplatesTaskTemplateGidInstantiateTask: t.procedure
    .input(
      type({
        task_template_gid: 'string',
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
        'data?': TaskTemplateInstantiateTaskRequestSchema,
      }),
    )
    .output(type({ 'data?': JobCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
