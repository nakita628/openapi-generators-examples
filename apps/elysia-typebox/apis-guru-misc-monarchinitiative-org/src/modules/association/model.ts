import { t, type UnwrapSchema } from 'elysia'
import { AssociationResultsSchema } from '../../components/schemas'

export const AssociationModel = {
  get_associations_betweenParams: t.Object({ object: t.String(), subject: t.String() }),
  get_associations_betweenQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    evidence: t.Optional(t.String()),
    unselect_evidence: t.Optional(t.Boolean({ default: false })),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    use_compact_associations: t.Optional(t.Boolean({ default: false })),
  }),
  get_associations_betweenResponse200: t.Array(AssociationResultsSchema),
  get_association_by_subject_category_searchParams: t.Object({ subject_category: t.String() }),
  get_association_by_subject_category_searchQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    evidence: t.Optional(t.String()),
    unselect_evidence: t.Optional(t.Boolean({ default: false })),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    use_compact_associations: t.Optional(t.Boolean({ default: false })),
    subject_taxon: t.Optional(t.String()),
    object_taxon: t.Optional(t.String()),
    relation: t.Optional(t.String()),
  }),
  get_association_by_subject_category_searchResponse200: t.Array(AssociationResultsSchema),
  get_association_by_subject_and_object_category_searchParams: t.Object({
    object_category: t.String(),
    subject_category: t.String(),
  }),
  get_association_by_subject_and_object_category_searchQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    evidence: t.Optional(t.String()),
    unselect_evidence: t.Optional(t.Boolean({ default: false })),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    use_compact_associations: t.Optional(t.Boolean({ default: false })),
    subject: t.Optional(t.String()),
    object: t.Optional(t.String()),
    subject_taxon: t.Optional(t.String()),
    object_taxon: t.Optional(t.String()),
    relation: t.Optional(t.String()),
  }),
  get_association_by_subject_and_object_category_searchResponse200:
    t.Array(AssociationResultsSchema),
  get_associations_fromParams: t.Object({ subject: t.String() }),
  get_associations_fromQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    evidence: t.Optional(t.String()),
    unselect_evidence: t.Optional(t.Boolean({ default: false })),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    use_compact_associations: t.Optional(t.Boolean({ default: false })),
    object_taxon: t.Optional(t.String()),
    relation: t.Optional(t.String()),
  }),
  get_associations_fromResponse200: t.Array(AssociationResultsSchema),
  get_associations_toParams: t.Object({ object: t.String() }),
  get_associations_toQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    evidence: t.Optional(t.String()),
    unselect_evidence: t.Optional(t.Boolean({ default: false })),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    use_compact_associations: t.Optional(t.Boolean({ default: false })),
  }),
  get_associations_toResponse200: t.Array(AssociationResultsSchema),
  get_association_by_subject_and_assoc_typeParams: t.Object({ association_type: t.String() }),
  get_association_by_subject_and_assoc_typeQuery: t.Object({
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    evidence: t.Optional(t.String()),
    unselect_evidence: t.Optional(t.Boolean({ default: false })),
    exclude_automatic_assertions: t.Optional(t.Boolean({ default: false })),
    use_compact_associations: t.Optional(t.Boolean({ default: false })),
    subject: t.Optional(t.String()),
    object: t.Optional(t.String()),
  }),
  get_association_by_subject_and_assoc_typeResponse200: t.Array(AssociationResultsSchema),
  get_association_objectParams: t.Object({ id: t.String() }),
  get_association_objectResponse200: t.Array(AssociationResultsSchema),
} as const

export type AssociationModel = {
  [k in keyof typeof AssociationModel]: UnwrapSchema<(typeof AssociationModel)[k]>
}
