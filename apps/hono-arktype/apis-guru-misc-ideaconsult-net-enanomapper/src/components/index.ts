import { type } from 'arktype'

export const DatasetSchema = type({
  'dataEntry?': type({}),
  'feature?': type({}),
  'model_uri?': 'string',
  'query?': type({}),
})

export type Dataset = typeof DatasetSchema.infer

export const FacetSchema = type({ 'facet?': type({}) })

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
})

export type Investigation = typeof InvestigationSchema.infer

export const SolrQuerySchema = type({
  'facet?': 'string',
  'filter?': 'string',
  'query?': 'string',
  'rows?': 'number.integer',
  'sort?': 'boolean',
  'start?': 'number.integer',
})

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
})

export type SolrResponse = typeof SolrResponseSchema.infer

export const SubstanceSchema = type({ 'substance?': type({}) })

export type Substance = typeof SubstanceSchema.infer

export const SubstanceCompositionSchema = type({ 'composition?': type({}), 'feature?': type({}) })

export type SubstanceComposition = typeof SubstanceCompositionSchema.infer

export const SubstanceStudySchema = type({ 'study?': type({}) })

export type SubstanceStudy = typeof SubstanceStudySchema.infer

export const SubstanceStudySummarySchema = type({ 'facet?': type({}) })

export type SubstanceStudySummary = typeof SubstanceStudySummarySchema.infer

export const AmbitDatabaseIdParamsSchema = type(
  "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
)

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'facet?': type({}),
        'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
      }),
    },
  },
  description: 'a JSON object with Solr query parameters',
}
