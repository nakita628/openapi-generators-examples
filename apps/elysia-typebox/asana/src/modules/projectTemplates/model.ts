import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../../components/schemas'

export const ProjectTemplatesModel = {
  getProjectTemplateParams: t.Object({ project_template_gid: t.String() }),
  getProjectTemplateQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getProjectTemplateResponse200: t.Object({ data: t.Optional(ProjectTemplateResponseSchema) }),
  deleteProjectTemplateParams: t.Object({ project_template_gid: t.String() }),
  deleteProjectTemplateQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteProjectTemplateResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getProjectTemplatesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    workspace: t.Optional(t.String()),
    team: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getProjectTemplatesResponse200: t.Object({
    data: t.Optional(t.Array(ProjectTemplateCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  instantiateProjectParams: t.Object({ project_template_gid: t.String() }),
  instantiateProjectQuery: t.Object({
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
  instantiateProjectBody: t.Object({
    data: t.Optional(ProjectTemplateInstantiateProjectRequestSchema),
  }),
  instantiateProjectResponse201: t.Object({ data: t.Optional(JobCompactSchema) }),
} as const

export type ProjectTemplatesModel = {
  [k in keyof typeof ProjectTemplatesModel]: UnwrapSchema<(typeof ProjectTemplatesModel)[k]>
}
