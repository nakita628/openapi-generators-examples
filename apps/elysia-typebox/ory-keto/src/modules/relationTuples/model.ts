import { t, type UnwrapSchema } from 'elysia'

export const RelationTuplesModel = {
  getRelationshipsQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page_token: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    object: t.Optional(t.String()),
    relation: t.Optional(t.String()),
    subject_id: t.Optional(t.String()),
    'subject_set.namespace': t.Optional(t.String()),
    'subject_set.object': t.Optional(t.String()),
    'subject_set.relation': t.Optional(t.String()),
  }),
  batchCheckPermissionQuery: t.Object({
    'max-depth': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  checkPermissionOrErrorQuery: t.Object({
    namespace: t.Optional(t.String()),
    object: t.Optional(t.String()),
    relation: t.Optional(t.String()),
    subject_id: t.Optional(t.String()),
    'subject_set.namespace': t.Optional(t.String()),
    'subject_set.object': t.Optional(t.String()),
    'subject_set.relation': t.Optional(t.String()),
    'max-depth': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  postCheckPermissionOrErrorQuery: t.Object({
    'max-depth': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  checkPermissionQuery: t.Object({
    namespace: t.Optional(t.String()),
    object: t.Optional(t.String()),
    relation: t.Optional(t.String()),
    subject_id: t.Optional(t.String()),
    'subject_set.namespace': t.Optional(t.String()),
    'subject_set.object': t.Optional(t.String()),
    'subject_set.relation': t.Optional(t.String()),
    'max-depth': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  postCheckPermissionQuery: t.Object({
    'max-depth': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  expandPermissionsQuery: t.Object({
    namespace: t.String(),
    object: t.String(),
    relation: t.String(),
    'max-depth': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type RelationTuplesModel = {
  [k in keyof typeof RelationTuplesModel]: UnwrapSchema<(typeof RelationTuplesModel)[k]>
}
