import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConceptRelationSchema = z.object({
  concept_created: z.string().exactOptional(),
  concept_id: z.int().exactOptional(),
  concept_name: z.string().exactOptional(),
  concept_status: z.string().exactOptional(),
  concept_type: z.string().exactOptional(),
  concept_updated: z.string().exactOptional(),
  is_times_tag: z.int().exactOptional(),
  vernacular: z.string().exactOptional(),
})

export type ConceptRelation = z.infer<typeof ConceptRelationSchema>

export const ConceptSchema = z.object({
  ancestors: z.array(ConceptRelationSchema).exactOptional(),
  article_list: z
    .object({
      results: z
        .array(
          z.object({
            body: z.string().exactOptional(),
            byline: z.string().exactOptional(),
            concepts: z
              .object({
                nytd_des: z.array(z.string()).exactOptional(),
                nytd_org: z.array(z.string()).exactOptional(),
                nytd_per: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            date: z.string().exactOptional(),
            document_type: z.string().exactOptional(),
            title: z.string().exactOptional(),
            type_of_material: z.string().exactOptional(),
            url: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      total: z.int().exactOptional(),
    })
    .exactOptional(),
  combinations: z
    .array(
      z.object({
        combination_note: z.string().exactOptional(),
        combination_source_concept_id: z.int().exactOptional(),
        combination_source_concept_name: z.string().exactOptional(),
        combination_source_concept_type: z.string().exactOptional(),
        combination_target_concept_id: z.int().exactOptional(),
        combination_target_concept_name: z.string().exactOptional(),
        combination_target_concept_type: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  concept_created: z.string().exactOptional(),
  concept_id: z.int().exactOptional(),
  concept_name: z.string().exactOptional(),
  concept_status: z.string().exactOptional(),
  concept_type: z.string().exactOptional(),
  concept_updated: z.string().exactOptional(),
  descendants: z.array(ConceptRelationSchema).exactOptional(),
  is_times_tag: z.int().exactOptional(),
  links: z
    .array(
      z.object({
        concept_id: z.int().exactOptional(),
        concept_name: z.string().exactOptional(),
        concept_status: z.string().exactOptional(),
        concept_type: z.string().exactOptional(),
        is_times_tag: z.int().exactOptional(),
        link: z.string().exactOptional(),
        link_id: z.int().exactOptional(),
        link_type: z.string().exactOptional(),
        mapping_type: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  scope_notes: z
    .array(
      z.object({
        scope_note: z.string().exactOptional(),
        scope_note_name: z.string().exactOptional(),
        scope_note_type: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  search_api_query: z.string().exactOptional(),
  taxonomy: z
    .array(
      z.object({
        source_concept_id: z.int().exactOptional(),
        source_concept_name: z.string().exactOptional(),
        source_concept_type: z.string().exactOptional(),
        source_concept_vernacular: z.string().exactOptional(),
        target_concept_id: z.int().exactOptional(),
        target_concept_name: z.string().exactOptional(),
        target_concept_type: z.string().exactOptional(),
        target_concept_vernacular: z.string().exactOptional(),
        taxonomic_relation: z.string().exactOptional(),
        taxonomic_verification_status: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
  vernacular: z.string().exactOptional(),
})

export type Concept = z.infer<typeof ConceptSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getNameConceptTypeSpecificConceptJsonHandler = defineHandler({
  param: z.object({
    'concept-type': z.enum(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
    'specific-concept': z.string(),
  }),
  query: z.object({
    fields: z
      .enum([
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
      ])
      .exactOptional(),
    query: z.string(),
  }),
  response: z.object({
    copyright: z.string().exactOptional(),
    num_results: z.int().exactOptional(),
    results: z.array(ConceptSchema).exactOptional(),
    status: z.string().exactOptional(),
  }),
})

export const getSearchJsonHandler = defineHandler({
  query: z.object({
    query: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    fields: z
      .enum([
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
      ])
      .exactOptional(),
  }),
  response: z.object({
    copyright: z.string().exactOptional(),
    num_results: z.int().exactOptional(),
    results: z.array(ConceptRelationSchema).exactOptional(),
    status: z.string().exactOptional(),
  }),
})
