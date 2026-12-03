import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
} from '../../components/schemas'

export const ProjectBriefsModel = {
  getProjectBriefParams: t.Object({ project_brief_gid: t.String() }),
  getProjectBriefQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'html_text',
            'permalink_url',
            'project',
            'project.name',
            'project.resource_subtype',
            'text',
            'title',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getProjectBriefResponse200: t.Object({ data: t.Optional(ProjectBriefResponseSchema) }),
  updateProjectBriefParams: t.Object({ project_brief_gid: t.String() }),
  updateProjectBriefQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'html_text',
            'permalink_url',
            'project',
            'project.name',
            'project.resource_subtype',
            'text',
            'title',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateProjectBriefBody: t.Object({ data: t.Optional(ProjectBriefRequestSchema) }),
  updateProjectBriefResponse200: t.Object({ data: t.Optional(ProjectBriefResponseSchema) }),
  deleteProjectBriefParams: t.Object({ project_brief_gid: t.String() }),
  deleteProjectBriefQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteProjectBriefResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type ProjectBriefsModel = {
  [k in keyof typeof ProjectBriefsModel]: UnwrapSchema<(typeof ProjectBriefsModel)[k]>
}
