import { defineHandler } from 'hono/factory'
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

export const getEnmDbInvestigationHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      type: "'byinvestigation' | 'byassay' | 'bysubstance' | 'byprovider' | 'bycitation' | 'bystudytype' | 'bystructure_inchikey' | 'bystructure_smiles' | 'bystructure_name' | 'bysubstance_name' | 'bysubstance_type'",
      search: 'string',
      'inchikey?': 'string',
      'id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InvestigationSchema['~standard'] },
})

export const getEnmDbQueryCompoundTermRepresentationHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      term: "'search' | 'url' | 'inchikey'",
      representation:
        "'all' | 'smiles' | 'reach' | 'stdinchi' | 'stdinchikey' | 'names' | 'iupac_name' | 'synonym' | 'cas' | 'einecs'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'search?': 'string',
      'b64search?': 'string',
      'casesens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bundle_uri?': 'string',
      'sameas?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getEnmDbQuerySimilarityHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'search?': 'string',
      'b64search?': 'string',
      'type?': "'smiles' | 'mol' | 'url'",
      'threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'dataset_uri?': 'string',
      'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bundle_uri?': 'string',
      'sameas?': 'string',
      'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getEnmDbQuerySmartsHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'search?': 'string',
      'b64search?': 'string',
      'type?': "'smiles' | 'mol' | 'url'",
      'dataset_uri?': 'string',
      'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bundle_uri?': 'string',
      'sameas?': 'string',
      'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getEnmDbQueryStudyHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
      'category?': 'string',
    })['~standard'],
  },
  response: { '~standard': FacetSchema['~standard'] },
})

export const getEnmDbSubstanceHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'search?': 'string',
      'type?': type.enumerated(
        'substancetype',
        'name',
        'like',
        'regexp',
        'uuif',
        'CompTox',
        'DOI',
        'reliability',
        'purposeFlag',
        'studyResultType',
        'isRobustStudy',
        'citation',
        'citationowner',
        'topcategory',
        'endpointcategory',
        'params',
        'owner_name',
        'owner_uuid',
        'related',
        'reference',
        'facet',
      ),
      'compound_uri?': 'string',
      'bundle_uri?': 'string',
      'addDummySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'studysummary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubstanceSchema['~standard'] },
})

export const getEnmDbSubstanceUuidHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      uuid: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'property_uris[]?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubstanceSchema['~standard'] },
})

export const getEnmDbSubstanceUuidCompositionHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      uuid: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubstanceCompositionSchema['~standard'] },
})

export const getEnmDbSubstanceUuidStructuresHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      uuid: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getEnmDbSubstanceUuidStudyHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      uuid: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
      'category?': 'string',
      'property_uri?': 'string',
      'property?': 'string',
      'investigation_uuid?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubstanceStudySchema['~standard'] },
})

export const getEnmDbSubstanceUuidStudySummaryHandler = defineHandler({
  param: {
    '~standard': type({
      db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      uuid: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
      'category?': 'string',
      'property_uri?': 'string',
      'property?': 'string',
      'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SubstanceStudySummarySchema['~standard'] },
})

export const getSelectHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'fq?': 'string',
      'fl?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wt?': "'json' | 'xml' | 'csv'",
    })['~standard'],
  },
  response: { '~standard': SolrResponseSchema['~standard'] },
})

export const postSelectHandler = defineHandler({
  query: { '~standard': type({ 'wt?': "'json' | 'xml'" })['~standard'] },
  json: {
    '~standard': type({
      'facet?': type({}),
      'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
    })['~standard'],
  },
  response: { '~standard': SolrResponseSchema['~standard'] },
})
