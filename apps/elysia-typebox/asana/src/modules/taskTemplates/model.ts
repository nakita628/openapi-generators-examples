import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  TaskTemplateCompactSchema,
  TaskTemplateInstantiateTaskRequestSchema,
  TaskTemplateResponseSchema,
} from '../../components/schemas'

export const TaskTemplatesModel = {
  getTaskTemplatesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    project: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['created_at', 'created_by', 'name', 'offset', 'path', 'project', 'template', 'uri'],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTaskTemplatesResponse200: t.Object({
    data: t.Optional(t.Array(TaskTemplateCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  getTaskTemplateParams: t.Object({ task_template_gid: t.String() }),
  getTaskTemplateQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'created_by', 'name', 'project', 'template'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getTaskTemplateResponse200: t.Object({ data: t.Optional(TaskTemplateResponseSchema) }),
  deleteTaskTemplateParams: t.Object({ task_template_gid: t.String() }),
  deleteTaskTemplateQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteTaskTemplateResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  instantiateTaskParams: t.Object({ task_template_gid: t.String() }),
  instantiateTaskQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  instantiateTaskBody: t.Object({ data: t.Optional(TaskTemplateInstantiateTaskRequestSchema) }),
  instantiateTaskResponse201: t.Object({ data: t.Optional(JobCompactSchema) }),
} as const

export type TaskTemplatesModel = {
  [k in keyof typeof TaskTemplatesModel]: UnwrapSchema<(typeof TaskTemplatesModel)[k]>
}
