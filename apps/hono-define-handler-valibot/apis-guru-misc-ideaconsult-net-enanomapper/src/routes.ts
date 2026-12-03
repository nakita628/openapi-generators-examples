import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DatasetSchema = v.partial(
  v.object({
    dataEntry: v.object({}),
    feature: v.object({}),
    model_uri: v.string(),
    query: v.object({}),
  }),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const FacetSchema = v.partial(v.object({ facet: v.object({}) }))

export type Facet = v.InferOutput<typeof FacetSchema>

export const InvestigationSchema = v.partial(
  v.object({
    _childDocuments_: v.object({}),
    assay: v.string(),
    document_uuid: v.string(),
    effectendpoint: v.string(),
    endpoint: v.string(),
    endpointcategory: v.string(),
    err: v.number(),
    errQualifier: v.string(),
    guidance: v.string(),
    investigation: v.string(),
    loQualifier: v.string(),
    loValue: v.number(),
    name: v.string(),
    owner_name: v.string(),
    publicname: v.string(),
    reference: v.string(),
    reference_owner: v.string(),
    reference_year: v.string(),
    resulttype: v.string(),
    s_uuid: v.string(),
    studyResultType: v.string(),
    substanceType: v.string(),
    textValue: v.string(),
    topcategory: v.string(),
    type_s: v.string(),
    unit: v.string(),
    upQualifier: v.string(),
    upValue: v.number(),
    updated: v.string(),
  }),
)

export type Investigation = v.InferOutput<typeof InvestigationSchema>

export const SolrQuerySchema = v.partial(
  v.object({
    facet: v.string(),
    filter: v.string(),
    query: v.string(),
    rows: v.pipe(v.number(), v.integer()),
    sort: v.boolean(),
    start: v.pipe(v.number(), v.integer()),
  }),
)

export type SolrQuery = v.InferOutput<typeof SolrQuerySchema>

export const SolrResponseSchema = v.partial(
  v.object({
    response: v.partial(
      v.object({
        docs: v.array(v.object({})),
        maxScore: v.number(),
        numFound: v.pipe(v.number(), v.integer()),
        start: v.pipe(v.number(), v.integer()),
      }),
    ),
    responseHeader: v.partial(
      v.object({
        QTime: v.pipe(v.number(), v.integer()),
        params: v.object({}),
        status: v.pipe(v.number(), v.integer()),
        zkConnected: v.boolean(),
      }),
    ),
  }),
)

export type SolrResponse = v.InferOutput<typeof SolrResponseSchema>

export const SubstanceSchema = v.partial(v.object({ substance: v.object({}) }))

export type Substance = v.InferOutput<typeof SubstanceSchema>

export const SubstanceCompositionSchema = v.partial(
  v.object({ composition: v.object({}), feature: v.object({}) }),
)

export type SubstanceComposition = v.InferOutput<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = v.partial(v.object({ study: v.object({}) }))

export type SubstanceStudy = v.InferOutput<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = v.partial(v.object({ facet: v.object({}) }))

export type SubstanceStudySummary = v.InferOutput<typeof SubstanceStudySummarySchema>

export const AmbitDatabaseIdParamsSchema = v.optional(
  v.picklist([
    'calibrate',
    'enanomapper',
    'enpra',
    'marina',
    'nanogenotox',
    'nanoinformatix',
    'nanoreg1',
    'nanoreg2',
    'nanotest',
  ]),
  'nanoreg1',
)

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(
          v.object({
            facet: v.object({}),
            params: v.partial(
              v.object({ fl: v.array(v.string()), rows: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
        v.metadata({
          examples: [
            '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
          ],
        }),
      ),
    },
  },
  description: 'a JSON object with Solr query parameters',
}

export const getEnmDbInvestigationHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
  }),
  query: v.object({
    type: v.picklist([
      'byinvestigation',
      'byassay',
      'bysubstance',
      'byprovider',
      'bycitation',
      'bystudytype',
      'bystructure_inchikey',
      'bystructure_smiles',
      'bystructure_name',
      'bysubstance_name',
      'bysubstance_type',
    ]),
    search: v.string(),
    inchikey: v.optional(v.string()),
    id: v.optional(v.string()),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pagesize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: InvestigationSchema,
})

export const getEnmDbQueryCompoundTermRepresentationHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
    term: v.picklist(['search', 'url', 'inchikey']),
    representation: v.picklist([
      'all',
      'smiles',
      'reach',
      'stdinchi',
      'stdinchikey',
      'names',
      'iupac_name',
      'synonym',
      'cas',
      'einecs',
    ]),
  }),
  query: v.partial(
    v.object({
      search: v.string(),
      b64search: v.string(),
      casesens: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      bundle_uri: v.string(),
      sameas: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: DatasetSchema,
})

export const getEnmDbQuerySimilarityHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
  }),
  query: v.partial(
    v.object({
      search: v.string(),
      b64search: v.string(),
      type: v.picklist(['smiles', 'mol', 'url']),
      threshold: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      dataset_uri: v.string(),
      filterBySubstance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      bundle_uri: v.string(),
      sameas: v.string(),
      mol: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: DatasetSchema,
})

export const getEnmDbQuerySmartsHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
  }),
  query: v.partial(
    v.object({
      search: v.string(),
      b64search: v.string(),
      type: v.picklist(['smiles', 'mol', 'url']),
      dataset_uri: v.string(),
      filterBySubstance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      bundle_uri: v.string(),
      sameas: v.string(),
      mol: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: DatasetSchema,
})

export const getEnmDbQueryStudyHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
  }),
  query: v.partial(
    v.object({
      top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
      category: v.string(),
    }),
  ),
  response: FacetSchema,
})

export const getEnmDbSubstanceHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
  }),
  query: v.partial(
    v.object({
      search: v.string(),
      type: v.picklist([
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
      ]),
      compound_uri: v.string(),
      bundle_uri: v.string(),
      addDummySubstance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      studysummary: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SubstanceSchema,
})

export const getEnmDbSubstanceUuidHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
    uuid: v.string(),
  }),
  query: v.partial(
    v.object({
      'property_uris[]': v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SubstanceSchema,
})

export const getEnmDbSubstanceUuidCompositionHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
    uuid: v.string(),
  }),
  query: v.partial(
    v.object({
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SubstanceCompositionSchema,
})

export const getEnmDbSubstanceUuidStructuresHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
    uuid: v.string(),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: DatasetSchema,
})

export const getEnmDbSubstanceUuidStudyHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
    uuid: v.string(),
  }),
  query: v.partial(
    v.object({
      top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
      category: v.string(),
      property_uri: v.string(),
      property: v.string(),
      investigation_uuid: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SubstanceStudySchema,
})

export const getEnmDbSubstanceUuidStudySummaryHandler = defineHandler({
  param: v.object({
    db: v.optional(
      v.picklist([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]),
      'nanoreg1',
    ),
    uuid: v.string(),
  }),
  query: v.partial(
    v.object({
      top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
      category: v.string(),
      property_uri: v.string(),
      property: v.string(),
      result: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pagesize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SubstanceStudySummarySchema,
})

export const getSelectHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string()),
    fq: v.optional(v.string()),
    fl: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    rows: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    wt: v.optional(v.picklist(['json', 'xml', 'csv']), 'xml'),
  }),
  response: SolrResponseSchema,
})

export const postSelectHandler = defineHandler({
  query: v.object({ wt: v.optional(v.picklist(['json', 'xml']), 'xml') }),
  json: v.pipe(
    v.partial(
      v.object({
        facet: v.object({}),
        params: v.partial(
          v.object({ fl: v.array(v.string()), rows: v.pipe(v.number(), v.integer()) }),
        ),
      }),
    ),
    v.metadata({
      examples: [
        '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
      ],
    }),
  ),
  response: SolrResponseSchema,
})
