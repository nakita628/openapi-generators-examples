import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchArtifactsQuery: t.Object({
    name: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { description: '', default: undefined })),
    orderby: t.Optional(
      t.UnionEnum(['name', 'createdOn'], { description: '', default: undefined }),
    ),
    labels: t.Optional(t.Array(t.String())),
    properties: t.Optional(t.Array(t.String())),
    description: t.Optional(t.String()),
    group: t.Optional(t.String()),
    globalId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    contentId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  searchArtifactsByContentQuery: t.Object({
    canonical: t.Optional(t.Boolean()),
    artifactType: t.Optional(t.String({ example: 'AVRO', description: '' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    orderby: t.Optional(t.UnionEnum(['name', 'createdOn'], { default: undefined })),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
