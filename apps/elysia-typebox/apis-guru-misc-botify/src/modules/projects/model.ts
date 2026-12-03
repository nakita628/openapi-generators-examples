import { t, type UnwrapSchema } from 'elysia'
import { ProjectSchema, ProjectSavedFilterSchema } from '../../components/schemas'

export const ProjectsModel = {
  getUserProjectsParams: t.Object({ username: t.String() }),
  getUserProjectsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUserProjectsResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(t.Array(ProjectSchema, { description: '', readOnly: true })),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  testUrlRewritingRulesParams: t.Object({ username: t.String(), project_slug: t.String() }),
  getSavedFiltersParams: t.Object({ username: t.String(), project_slug: t.String() }),
  getSavedFiltersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSavedFiltersResponse200: t.Object({
    count: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    next: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    page: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
    previous: t.ReadonlyOptional(t.String({ description: '', readOnly: true })),
    results: t.ReadonlyOptional(
      t.Array(ProjectSavedFilterSchema, { description: '', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({ maximum: 9007199254740991, description: '', readOnly: true }),
    ),
  }),
  getSavedFilterParams: t.Object({
    username: t.String(),
    project_slug: t.String(),
    identifier: t.String(),
  }),
  getProjectUrlsAggsParams: t.Object({ username: t.String(), project_slug: t.String() }),
  getProjectUrlsAggsQuery: t.Object({
    area: t.Optional(t.UnionEnum(['current', 'disappeared', 'new'], { default: 'current' })),
    last_analysis_slug: t.Optional(t.String()),
    nb_analyses: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 20, default: 20 })),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
