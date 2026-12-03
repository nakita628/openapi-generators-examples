import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DatasetSchema = type({
  'dataEntry?': type({}),
  'feature?': type({}),
  'model_uri?': 'string',
  'query?': type({}),
}).configure({ ref: 'Dataset' })

export type Dataset = typeof DatasetSchema.infer

export const FacetSchema = type({ 'facet?': type({}) }).configure({ ref: 'Facet' })

export type Facet = typeof FacetSchema.infer

export const InvestigationSchema = type({
  '_childDocuments_?': type({}),
  'assay?': 'string',
  'document_uuid?': 'string',
  'effectendpoint?': 'string',
  'endpoint?': 'string',
  'endpointcategory?': 'string',
  'err?': 'number',
  'errQualifier?': 'string',
  'guidance?': 'string',
  'investigation?': 'string',
  'loQualifier?': 'string',
  'loValue?': 'number',
  'name?': 'string',
  'owner_name?': 'string',
  'publicname?': 'string',
  'reference?': 'string',
  'reference_owner?': 'string',
  'reference_year?': 'string',
  'resulttype?': 'string',
  's_uuid?': 'string',
  'studyResultType?': 'string',
  'substanceType?': 'string',
  'textValue?': 'string',
  'topcategory?': 'string',
  'type_s?': 'string',
  'unit?': 'string',
  'upQualifier?': 'string',
  'upValue?': 'number',
  'updated?': 'string',
}).configure({ ref: 'Investigation' })

export type Investigation = typeof InvestigationSchema.infer

export const SolrQuerySchema = type({
  'facet?': 'string',
  'filter?': 'string',
  'query?': 'string',
  'rows?': 'number.integer',
  'sort?': 'boolean',
  'start?': 'number.integer',
}).configure({ ref: 'SolrQuery' })

export type SolrQuery = typeof SolrQuerySchema.infer

export const SolrResponseSchema = type({
  'response?': type({
    'docs?': type(type({})).array(),
    'maxScore?': 'number',
    'numFound?': 'number.integer',
    'start?': 'number.integer',
  }),
  'responseHeader?': type({
    'QTime?': 'number.integer',
    'params?': type({}),
    'status?': 'number.integer',
    'zkConnected?': 'boolean',
  }),
}).configure({ ref: 'SolrResponse' })

export type SolrResponse = typeof SolrResponseSchema.infer

export const SubstanceSchema = type({ 'substance?': type({}) }).configure({ ref: 'Substance' })

export type Substance = typeof SubstanceSchema.infer

export const SubstanceCompositionSchema = type({
  'composition?': type({}),
  'feature?': type({}),
}).configure({ ref: 'SubstanceComposition' })

export type SubstanceComposition = typeof SubstanceCompositionSchema.infer

export const SubstanceStudySchema = type({ 'study?': type({}) }).configure({
  ref: 'SubstanceStudy',
})

export type SubstanceStudy = typeof SubstanceStudySchema.infer

export const SubstanceStudySummarySchema = type({ 'facet?': type({}) }).configure({
  ref: 'SubstanceStudySummary',
})

export type SubstanceStudySummary = typeof SubstanceStudySummarySchema.infer

export const AmbitDatabaseIdParamsSchema = resolver(
  type(
    "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
  ),
)

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'facet?': type({}),
          'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
        }),
      ),
    },
  },
  description: 'a JSON object with Solr query parameters',
}
