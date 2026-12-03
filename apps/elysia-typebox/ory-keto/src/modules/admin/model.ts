import { t, type UnwrapSchema } from 'elysia'
import { RelationshipPatchSchema } from '../../components/schemas'

export const AdminModel = {
  deleteRelationshipsQuery: t.Object({
    namespace: t.Optional(t.String()),
    object: t.Optional(t.String()),
    relation: t.Optional(t.String()),
    subject_id: t.Optional(t.String()),
    'subject_set.namespace': t.Optional(t.String()),
    'subject_set.object': t.Optional(t.String()),
    'subject_set.relation': t.Optional(t.String()),
  }),
  patchRelationshipsBody: t.Array(RelationshipPatchSchema),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
