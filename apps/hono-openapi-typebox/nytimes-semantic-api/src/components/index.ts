import { Type, type Static } from 'typebox'

export const ConceptRelationSchema = Type.Object(
  {
    concept_created: Type.Optional(Type.String()),
    concept_id: Type.Optional(Type.Integer()),
    concept_name: Type.Optional(Type.String()),
    concept_status: Type.Optional(Type.String()),
    concept_type: Type.Optional(Type.String()),
    concept_updated: Type.Optional(Type.String()),
    is_times_tag: Type.Optional(Type.Integer()),
    vernacular: Type.Optional(Type.String()),
  },
  { ref: 'ConceptRelation' },
)

export type ConceptRelation = Static<typeof ConceptRelationSchema>

export const ConceptSchema = Type.Object(
  {
    ancestors: Type.Optional(Type.Array(ConceptRelationSchema)),
    article_list: Type.Optional(
      Type.Object({
        results: Type.Optional(
          Type.Array(
            Type.Object({
              body: Type.Optional(Type.String()),
              byline: Type.Optional(Type.String()),
              concepts: Type.Optional(
                Type.Object({
                  nytd_des: Type.Optional(Type.Array(Type.String())),
                  nytd_org: Type.Optional(Type.Array(Type.String())),
                  nytd_per: Type.Optional(Type.Array(Type.String())),
                }),
              ),
              date: Type.Optional(Type.String()),
              document_type: Type.Optional(Type.String()),
              title: Type.Optional(Type.String()),
              type_of_material: Type.Optional(Type.String()),
              url: Type.Optional(Type.String()),
            }),
          ),
        ),
        total: Type.Optional(Type.Integer()),
      }),
    ),
    combinations: Type.Optional(
      Type.Array(
        Type.Object({
          combination_note: Type.Optional(Type.String()),
          combination_source_concept_id: Type.Optional(Type.Integer()),
          combination_source_concept_name: Type.Optional(Type.String()),
          combination_source_concept_type: Type.Optional(Type.String()),
          combination_target_concept_id: Type.Optional(Type.Integer()),
          combination_target_concept_name: Type.Optional(Type.String()),
          combination_target_concept_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    concept_created: Type.Optional(Type.String()),
    concept_id: Type.Optional(Type.Integer()),
    concept_name: Type.Optional(Type.String()),
    concept_status: Type.Optional(Type.String()),
    concept_type: Type.Optional(Type.String()),
    concept_updated: Type.Optional(Type.String()),
    descendants: Type.Optional(Type.Array(ConceptRelationSchema)),
    is_times_tag: Type.Optional(Type.Integer()),
    links: Type.Optional(
      Type.Array(
        Type.Object({
          concept_id: Type.Optional(Type.Integer()),
          concept_name: Type.Optional(Type.String()),
          concept_status: Type.Optional(Type.String()),
          concept_type: Type.Optional(Type.String()),
          is_times_tag: Type.Optional(Type.Integer()),
          link: Type.Optional(Type.String()),
          link_id: Type.Optional(Type.Integer()),
          link_type: Type.Optional(Type.String()),
          mapping_type: Type.Optional(Type.String()),
          relation: Type.Optional(Type.String()),
        }),
      ),
    ),
    scope_notes: Type.Optional(
      Type.Array(
        Type.Object({
          scope_note: Type.Optional(Type.String()),
          scope_note_name: Type.Optional(Type.String()),
          scope_note_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    search_api_query: Type.Optional(Type.String()),
    taxonomy: Type.Optional(
      Type.Array(
        Type.Object({
          source_concept_id: Type.Optional(Type.Integer()),
          source_concept_name: Type.Optional(Type.String()),
          source_concept_type: Type.Optional(Type.String()),
          source_concept_vernacular: Type.Optional(Type.String()),
          target_concept_id: Type.Optional(Type.Integer()),
          target_concept_name: Type.Optional(Type.String()),
          target_concept_type: Type.Optional(Type.String()),
          target_concept_vernacular: Type.Optional(Type.String()),
          taxonomic_relation: Type.Optional(Type.String()),
          taxonomic_verification_status: Type.Optional(Type.String()),
        }),
      ),
    ),
    vernacular: Type.Optional(Type.String()),
  },
  { ref: 'Concept' },
)

export type Concept = Static<typeof ConceptSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
