import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema, ProjectSchema } from '../../components/schemas'

export const ProjectsModel = {
  projects_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    order: t.Optional(
      t.UnionEnum(['published_date', 'modified_date', 'views'], { default: 'published_date' }),
    ),
    order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    institution: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    published_since: t.Optional(t.String()),
    group: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  projects_listHeaders: t.Object({ 'x-cursor': t.Optional(t.String({ format: 'uuid' })) }),
  projects_listResponse200: t.Array(ProjectSchema),
  projects_searchHeaders: t.Object({ 'x-cursor': t.Optional(t.String({ format: 'uuid' })) }),
  projects_searchResponse200: t.Array(ProjectSchema),
  project_detailsParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  project_articlesParams: t.Object({
    project_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  project_articlesResponse200: t.Array(ArticleSchema),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
