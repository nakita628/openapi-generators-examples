import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  getProjectsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
    start: t.Optional(t.String()),
  }),
  addProjectQuery: t.Object({
    repository: t.String({ format: 'uri' }),
    language: t.Optional(t.Array(t.String())),
    mode: t.Optional(t.UnionEnum(['full', 'sparse', 'upload'], { default: undefined })),
    commit: t.Optional(t.String()),
    date: t.Optional(t.Date()),
    'worker-label': t.Optional(t.Array(t.String())),
  }),
  getProjectParams: t.Object({
    'project-id': t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  deleteProjectParams: t.Object({
    'project-id': t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  getProjectConfigParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectConfigQuery: t.Object({
    source: t.Optional(t.UnionEnum(['repository', 'administrator'], { default: undefined })),
  }),
  getProjectConfigResponse400: t.Object({}),
  setProjectConfigParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectByUrlIdentifierParams: t.Object({
    provider: t.String(),
    org: t.String(),
    name: t.String(),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
