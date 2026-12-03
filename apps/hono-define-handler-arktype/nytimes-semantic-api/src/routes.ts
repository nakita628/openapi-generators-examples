import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConceptRelationSchema = type({
  'concept_created?': 'string',
  'concept_id?': 'number.integer',
  'concept_name?': 'string',
  'concept_status?': 'string',
  'concept_type?': 'string',
  'concept_updated?': 'string',
  'is_times_tag?': 'number.integer',
  'vernacular?': 'string',
})

export type ConceptRelation = typeof ConceptRelationSchema.infer

export const ConceptSchema = type({
  'ancestors?': type(ConceptRelationSchema).array(),
  'article_list?': type({
    'results?': type(
      type({
        'body?': 'string',
        'byline?': 'string',
        'concepts?': type({
          'nytd_des?': 'string[]',
          'nytd_org?': 'string[]',
          'nytd_per?': 'string[]',
        }),
        'date?': 'string',
        'document_type?': 'string',
        'title?': 'string',
        'type_of_material?': 'string',
        'url?': 'string',
      }),
    ).array(),
    'total?': 'number.integer',
  }),
  'combinations?': type(
    type({
      'combination_note?': 'string',
      'combination_source_concept_id?': 'number.integer',
      'combination_source_concept_name?': 'string',
      'combination_source_concept_type?': 'string',
      'combination_target_concept_id?': 'number.integer',
      'combination_target_concept_name?': 'string',
      'combination_target_concept_type?': 'string',
    }),
  ).array(),
  'concept_created?': 'string',
  'concept_id?': 'number.integer',
  'concept_name?': 'string',
  'concept_status?': 'string',
  'concept_type?': 'string',
  'concept_updated?': 'string',
  'descendants?': type(ConceptRelationSchema).array(),
  'is_times_tag?': 'number.integer',
  'links?': type(
    type({
      'concept_id?': 'number.integer',
      'concept_name?': 'string',
      'concept_status?': 'string',
      'concept_type?': 'string',
      'is_times_tag?': 'number.integer',
      'link?': 'string',
      'link_id?': 'number.integer',
      'link_type?': 'string',
      'mapping_type?': 'string',
      'relation?': 'string',
    }),
  ).array(),
  'scope_notes?': type(
    type({ 'scope_note?': 'string', 'scope_note_name?': 'string', 'scope_note_type?': 'string' }),
  ).array(),
  'search_api_query?': 'string',
  'taxonomy?': type(
    type({
      'source_concept_id?': 'number.integer',
      'source_concept_name?': 'string',
      'source_concept_type?': 'string',
      'source_concept_vernacular?': 'string',
      'target_concept_id?': 'number.integer',
      'target_concept_name?': 'string',
      'target_concept_type?': 'string',
      'target_concept_vernacular?': 'string',
      'taxonomic_relation?': 'string',
      'taxonomic_verification_status?': 'string',
    }),
  ).array(),
  'vernacular?': 'string',
})

export type Concept = typeof ConceptSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getNameConceptTypeSpecificConceptJsonHandler = defineHandler({
  param: {
    '~standard': type({
      'concept-type': "'nytd_geo' | 'nytd_per' | 'nytd_org' | 'nytd_des'",
      'specific-concept': 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?':
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
      query: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ConceptSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getSearchJsonHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fields?':
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ConceptRelationSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})
