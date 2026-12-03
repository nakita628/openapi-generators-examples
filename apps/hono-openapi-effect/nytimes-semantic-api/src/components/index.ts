import { Schema } from 'effect'

export const ConceptRelationSchema = Schema.Struct({
  concept_created: Schema.optionalKey(Schema.String),
  concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  concept_name: Schema.optionalKey(Schema.String),
  concept_status: Schema.optionalKey(Schema.String),
  concept_type: Schema.optionalKey(Schema.String),
  concept_updated: Schema.optionalKey(Schema.String),
  is_times_tag: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vernacular: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConceptRelation' })

export type ConceptRelation = Schema.Schema.Type<typeof ConceptRelationSchema>

export const ConceptSchema = Schema.Struct({
  ancestors: Schema.optionalKey(Schema.Array(ConceptRelationSchema)),
  article_list: Schema.optionalKey(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            body: Schema.optionalKey(Schema.String),
            byline: Schema.optionalKey(Schema.String),
            concepts: Schema.optionalKey(
              Schema.Struct({
                nytd_des: Schema.optionalKey(Schema.Array(Schema.String)),
                nytd_org: Schema.optionalKey(Schema.Array(Schema.String)),
                nytd_per: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
            date: Schema.optionalKey(Schema.String),
            document_type: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            type_of_material: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  combinations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        combination_note: Schema.optionalKey(Schema.String),
        combination_source_concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        combination_source_concept_name: Schema.optionalKey(Schema.String),
        combination_source_concept_type: Schema.optionalKey(Schema.String),
        combination_target_concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        combination_target_concept_name: Schema.optionalKey(Schema.String),
        combination_target_concept_type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  concept_created: Schema.optionalKey(Schema.String),
  concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  concept_name: Schema.optionalKey(Schema.String),
  concept_status: Schema.optionalKey(Schema.String),
  concept_type: Schema.optionalKey(Schema.String),
  concept_updated: Schema.optionalKey(Schema.String),
  descendants: Schema.optionalKey(Schema.Array(ConceptRelationSchema)),
  is_times_tag: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  links: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        concept_name: Schema.optionalKey(Schema.String),
        concept_status: Schema.optionalKey(Schema.String),
        concept_type: Schema.optionalKey(Schema.String),
        is_times_tag: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        link: Schema.optionalKey(Schema.String),
        link_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        link_type: Schema.optionalKey(Schema.String),
        mapping_type: Schema.optionalKey(Schema.String),
        relation: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  scope_notes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        scope_note: Schema.optionalKey(Schema.String),
        scope_note_name: Schema.optionalKey(Schema.String),
        scope_note_type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  search_api_query: Schema.optionalKey(Schema.String),
  taxonomy: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        source_concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        source_concept_name: Schema.optionalKey(Schema.String),
        source_concept_type: Schema.optionalKey(Schema.String),
        source_concept_vernacular: Schema.optionalKey(Schema.String),
        target_concept_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        target_concept_name: Schema.optionalKey(Schema.String),
        target_concept_type: Schema.optionalKey(Schema.String),
        target_concept_vernacular: Schema.optionalKey(Schema.String),
        taxonomic_relation: Schema.optionalKey(Schema.String),
        taxonomic_verification_status: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  vernacular: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Concept' })

export type Concept = Schema.Schema.Type<typeof ConceptSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
