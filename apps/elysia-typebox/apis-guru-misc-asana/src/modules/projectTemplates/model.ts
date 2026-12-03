import { t, type UnwrapSchema } from 'elysia'
import {
  JobCompactSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../../components/schemas'

export const ProjectTemplatesModel = {
  getProjectTemplatesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    workspace: t.Optional(t.String()),
    team: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getProjectTemplatesResponse200: t.Object({
    data: t.Optional(t.Array(ProjectTemplateCompactSchema)),
  }),
  getProjectTemplateParams: t.Object({ project_template_gid: t.String() }),
  getProjectTemplateQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getProjectTemplateResponse200: t.Object({ data: t.Optional(ProjectTemplateResponseSchema) }),
  instantiateProjectParams: t.Object({ project_template_gid: t.String() }),
  instantiateProjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  instantiateProjectBody: t.Object({
    data: t.Optional(ProjectTemplateInstantiateProjectRequestSchema),
  }),
  instantiateProjectResponse201: t.Object({ data: t.Optional(JobCompactSchema) }),
} as const

export type ProjectTemplatesModel = {
  [k in keyof typeof ProjectTemplatesModel]: UnwrapSchema<(typeof ProjectTemplatesModel)[k]>
}
