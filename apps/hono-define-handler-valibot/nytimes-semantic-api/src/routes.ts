import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConceptRelationSchema = v.partial(
  v.object({
    concept_created: v.string(),
    concept_id: v.pipe(v.number(), v.integer()),
    concept_name: v.string(),
    concept_status: v.string(),
    concept_type: v.string(),
    concept_updated: v.string(),
    is_times_tag: v.pipe(v.number(), v.integer()),
    vernacular: v.string(),
  }),
)

export type ConceptRelation = v.InferOutput<typeof ConceptRelationSchema>

export const ConceptSchema = v.partial(
  v.object({
    ancestors: v.array(ConceptRelationSchema),
    article_list: v.partial(
      v.object({
        results: v.array(
          v.partial(
            v.object({
              body: v.string(),
              byline: v.string(),
              concepts: v.partial(
                v.object({
                  nytd_des: v.array(v.string()),
                  nytd_org: v.array(v.string()),
                  nytd_per: v.array(v.string()),
                }),
              ),
              date: v.string(),
              document_type: v.string(),
              title: v.string(),
              type_of_material: v.string(),
              url: v.string(),
            }),
          ),
        ),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    combinations: v.array(
      v.partial(
        v.object({
          combination_note: v.string(),
          combination_source_concept_id: v.pipe(v.number(), v.integer()),
          combination_source_concept_name: v.string(),
          combination_source_concept_type: v.string(),
          combination_target_concept_id: v.pipe(v.number(), v.integer()),
          combination_target_concept_name: v.string(),
          combination_target_concept_type: v.string(),
        }),
      ),
    ),
    concept_created: v.string(),
    concept_id: v.pipe(v.number(), v.integer()),
    concept_name: v.string(),
    concept_status: v.string(),
    concept_type: v.string(),
    concept_updated: v.string(),
    descendants: v.array(ConceptRelationSchema),
    is_times_tag: v.pipe(v.number(), v.integer()),
    links: v.array(
      v.partial(
        v.object({
          concept_id: v.pipe(v.number(), v.integer()),
          concept_name: v.string(),
          concept_status: v.string(),
          concept_type: v.string(),
          is_times_tag: v.pipe(v.number(), v.integer()),
          link: v.string(),
          link_id: v.pipe(v.number(), v.integer()),
          link_type: v.string(),
          mapping_type: v.string(),
          relation: v.string(),
        }),
      ),
    ),
    scope_notes: v.array(
      v.partial(
        v.object({
          scope_note: v.string(),
          scope_note_name: v.string(),
          scope_note_type: v.string(),
        }),
      ),
    ),
    search_api_query: v.string(),
    taxonomy: v.array(
      v.partial(
        v.object({
          source_concept_id: v.pipe(v.number(), v.integer()),
          source_concept_name: v.string(),
          source_concept_type: v.string(),
          source_concept_vernacular: v.string(),
          target_concept_id: v.pipe(v.number(), v.integer()),
          target_concept_name: v.string(),
          target_concept_type: v.string(),
          target_concept_vernacular: v.string(),
          taxonomic_relation: v.string(),
          taxonomic_verification_status: v.string(),
        }),
      ),
    ),
    vernacular: v.string(),
  }),
)

export type Concept = v.InferOutput<typeof ConceptSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getNameConceptTypeSpecificConceptJsonHandler = defineHandler({
  param: v.object({
    'concept-type': v.picklist(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
    'specific-concept': v.string(),
  }),
  query: v.object({
    fields: v.optional(
      v.picklist([
        'all',
        'pages',
        'ticker_symbol',
        'links',
        'taxonomy',
        'combinations',
        'geocodes',
        'article_list',
        'scope_notes',
        'search_api_query',
      ]),
    ),
    query: v.string(),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(ConceptSchema),
      status: v.string(),
    }),
  ),
})

export const getSearchJsonHandler = defineHandler({
  query: v.object({
    query: v.string(),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    fields: v.optional(
      v.picklist([
        'all',
        'pages',
        'ticker_symbol',
        'links',
        'taxonomy',
        'combinations',
        'geocodes',
        'article_list',
        'scope_notes',
        'search_api_query',
      ]),
    ),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(ConceptRelationSchema),
      status: v.string(),
    }),
  ),
})
