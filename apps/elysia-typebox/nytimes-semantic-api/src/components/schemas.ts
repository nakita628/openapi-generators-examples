import { t } from 'elysia'

export const ConceptRelationSchema = t.Object({
  concept_created: t.Optional(t.String()),
  concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  concept_name: t.Optional(t.String()),
  concept_status: t.Optional(t.String()),
  concept_type: t.Optional(t.String()),
  concept_updated: t.Optional(t.String()),
  is_times_tag: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vernacular: t.Optional(t.String()),
})

export const ConceptSchema = t.Object({
  ancestors: t.Optional(t.Array(ConceptRelationSchema)),
  article_list: t.Optional(
    t.Object({
      results: t.Optional(
        t.Array(
          t.Object({
            body: t.Optional(t.String()),
            byline: t.Optional(t.String()),
            concepts: t.Optional(
              t.Object({
                nytd_des: t.Optional(t.Array(t.String())),
                nytd_org: t.Optional(t.Array(t.String())),
                nytd_per: t.Optional(t.Array(t.String())),
              }),
            ),
            date: t.Optional(t.String()),
            document_type: t.Optional(t.String()),
            title: t.Optional(t.String()),
            type_of_material: t.Optional(t.String()),
            url: t.Optional(t.String()),
          }),
        ),
      ),
      total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  combinations: t.Optional(
    t.Array(
      t.Object({
        combination_note: t.Optional(t.String()),
        combination_source_concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        combination_source_concept_name: t.Optional(t.String()),
        combination_source_concept_type: t.Optional(t.String()),
        combination_target_concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        combination_target_concept_name: t.Optional(t.String()),
        combination_target_concept_type: t.Optional(t.String()),
      }),
    ),
  ),
  concept_created: t.Optional(t.String()),
  concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  concept_name: t.Optional(t.String()),
  concept_status: t.Optional(t.String()),
  concept_type: t.Optional(t.String()),
  concept_updated: t.Optional(t.String()),
  descendants: t.Optional(t.Array(ConceptRelationSchema)),
  is_times_tag: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  links: t.Optional(
    t.Array(
      t.Object({
        concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        concept_name: t.Optional(t.String()),
        concept_status: t.Optional(t.String()),
        concept_type: t.Optional(t.String()),
        is_times_tag: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        link: t.Optional(t.String()),
        link_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        link_type: t.Optional(t.String()),
        mapping_type: t.Optional(t.String()),
        relation: t.Optional(t.String()),
      }),
    ),
  ),
  scope_notes: t.Optional(
    t.Array(
      t.Object({
        scope_note: t.Optional(t.String()),
        scope_note_name: t.Optional(t.String()),
        scope_note_type: t.Optional(t.String()),
      }),
    ),
  ),
  search_api_query: t.Optional(t.String()),
  taxonomy: t.Optional(
    t.Array(
      t.Object({
        source_concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        source_concept_name: t.Optional(t.String()),
        source_concept_type: t.Optional(t.String()),
        source_concept_vernacular: t.Optional(t.String()),
        target_concept_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        target_concept_name: t.Optional(t.String()),
        target_concept_type: t.Optional(t.String()),
        target_concept_vernacular: t.Optional(t.String()),
        taxonomic_relation: t.Optional(t.String()),
        taxonomic_verification_status: t.Optional(t.String()),
      }),
    ),
  ),
  vernacular: t.Optional(t.String()),
})
