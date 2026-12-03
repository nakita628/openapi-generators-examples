import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DatasetSchema = z.object({
  dataEntry: z.object({}).exactOptional(),
  feature: z.object({}).exactOptional(),
  model_uri: z.string().exactOptional(),
  query: z.object({}).exactOptional(),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const FacetSchema = z.object({ facet: z.object({}).exactOptional() })

export type Facet = z.infer<typeof FacetSchema>

export const InvestigationSchema = z.object({
  _childDocuments_: z.object({}).exactOptional(),
  assay: z.string().exactOptional(),
  document_uuid: z.string().exactOptional(),
  effectendpoint: z.string().exactOptional(),
  endpoint: z.string().exactOptional(),
  endpointcategory: z.string().exactOptional(),
  err: z.number().exactOptional(),
  errQualifier: z.string().exactOptional(),
  guidance: z.string().exactOptional(),
  investigation: z.string().exactOptional(),
  loQualifier: z.string().exactOptional(),
  loValue: z.number().exactOptional(),
  name: z.string().exactOptional(),
  owner_name: z.string().exactOptional(),
  publicname: z.string().exactOptional(),
  reference: z.string().exactOptional(),
  reference_owner: z.string().exactOptional(),
  reference_year: z.string().exactOptional(),
  resulttype: z.string().exactOptional(),
  s_uuid: z.string().exactOptional(),
  studyResultType: z.string().exactOptional(),
  substanceType: z.string().exactOptional(),
  textValue: z.string().exactOptional(),
  topcategory: z.string().exactOptional(),
  type_s: z.string().exactOptional(),
  unit: z.string().exactOptional(),
  upQualifier: z.string().exactOptional(),
  upValue: z.number().exactOptional(),
  updated: z.string().exactOptional(),
})

export type Investigation = z.infer<typeof InvestigationSchema>

export const SolrQuerySchema = z.object({
  facet: z.string().exactOptional(),
  filter: z.string().exactOptional(),
  query: z.string().exactOptional(),
  rows: z.int().exactOptional(),
  sort: z.boolean().exactOptional(),
  start: z.int().exactOptional(),
})

export type SolrQuery = z.infer<typeof SolrQuerySchema>

export const SolrResponseSchema = z.object({
  response: z
    .object({
      docs: z.array(z.object({})).exactOptional(),
      maxScore: z.number().exactOptional(),
      numFound: z.int().exactOptional(),
      start: z.int().exactOptional(),
    })
    .exactOptional(),
  responseHeader: z
    .object({
      QTime: z.int().exactOptional(),
      params: z.object({}).exactOptional(),
      status: z.int().exactOptional(),
      zkConnected: z.boolean().exactOptional(),
    })
    .exactOptional(),
})

export type SolrResponse = z.infer<typeof SolrResponseSchema>

export const SubstanceSchema = z.object({ substance: z.object({}).exactOptional() })

export type Substance = z.infer<typeof SubstanceSchema>

export const SubstanceCompositionSchema = z.object({
  composition: z.object({}).exactOptional(),
  feature: z.object({}).exactOptional(),
})

export type SubstanceComposition = z.infer<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = z.object({ study: z.object({}).exactOptional() })

export type SubstanceStudy = z.infer<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = z.object({ facet: z.object({}).exactOptional() })

export type SubstanceStudySummary = z.infer<typeof SubstanceStudySummarySchema>

export const AmbitDatabaseIdParamsSchema = z
  .enum([
    'calibrate',
    'enanomapper',
    'enpra',
    'marina',
    'nanogenotox',
    'nanoinformatix',
    'nanoreg1',
    'nanoreg2',
    'nanotest',
  ])
  .default('nanoreg1')

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          facet: z.object({}).exactOptional(),
          params: z
            .object({ fl: z.array(z.string()).exactOptional(), rows: z.int().exactOptional() })
            .exactOptional(),
        })
        .meta({
          examples: [
            '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
          ],
        }),
    },
  },
  description: 'a JSON object with Solr query parameters',
}

export const getEnmDbInvestigationHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
  }),
  query: z.object({
    type: z.enum([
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
    search: z.string(),
    inchikey: z.string().exactOptional(),
    id: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: InvestigationSchema,
})

export const getEnmDbQueryCompoundTermRepresentationHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
    term: z.enum(['search', 'url', 'inchikey']),
    representation: z.enum([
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
  query: z.object({
    search: z.string().exactOptional(),
    b64search: z.string().exactOptional(),
    casesens: z.stringbool().exactOptional(),
    bundle_uri: z.string().exactOptional(),
    sameas: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: DatasetSchema,
})

export const getEnmDbQuerySimilarityHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
  }),
  query: z.object({
    search: z.string().exactOptional(),
    b64search: z.string().exactOptional(),
    type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
    threshold: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    dataset_uri: z.string().exactOptional(),
    filterBySubstance: z.stringbool().exactOptional(),
    bundle_uri: z.string().exactOptional(),
    sameas: z.string().exactOptional(),
    mol: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: DatasetSchema,
})

export const getEnmDbQuerySmartsHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
  }),
  query: z.object({
    search: z.string().exactOptional(),
    b64search: z.string().exactOptional(),
    type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
    dataset_uri: z.string().exactOptional(),
    filterBySubstance: z.stringbool().exactOptional(),
    bundle_uri: z.string().exactOptional(),
    sameas: z.string().exactOptional(),
    mol: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: DatasetSchema,
})

export const getEnmDbQueryStudyHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
  }),
  query: z.object({
    top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
    category: z.string().exactOptional(),
  }),
  response: FacetSchema,
})

export const getEnmDbSubstanceHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
  }),
  query: z.object({
    search: z.string().exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    compound_uri: z.string().exactOptional(),
    bundle_uri: z.string().exactOptional(),
    addDummySubstance: z.stringbool().exactOptional(),
    studysummary: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SubstanceSchema,
})

export const getEnmDbSubstanceUuidHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
    uuid: z.string(),
  }),
  query: z.object({
    'property_uris[]': z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SubstanceSchema,
})

export const getEnmDbSubstanceUuidCompositionHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
    uuid: z.string(),
  }),
  query: z.object({
    all: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SubstanceCompositionSchema,
})

export const getEnmDbSubstanceUuidStructuresHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
    uuid: z.string(),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: DatasetSchema,
})

export const getEnmDbSubstanceUuidStudyHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
    uuid: z.string(),
  }),
  query: z.object({
    top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
    category: z.string().exactOptional(),
    property_uri: z.string().exactOptional(),
    property: z.string().exactOptional(),
    investigation_uuid: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SubstanceStudySchema,
})

export const getEnmDbSubstanceUuidStudySummaryHandler = defineHandler({
  param: z.object({
    db: z
      .enum([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ])
      .default('nanoreg1'),
    uuid: z.string(),
  }),
  query: z.object({
    top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
    category: z.string().exactOptional(),
    property_uri: z.string().exactOptional(),
    property: z.string().exactOptional(),
    result: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SubstanceStudySummarySchema,
})

export const getSelectHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    fq: z.string().exactOptional(),
    fl: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    wt: z.enum(['json', 'xml', 'csv']).default('xml').exactOptional(),
  }),
  response: SolrResponseSchema,
})

export const postSelectHandler = defineHandler({
  query: z.object({ wt: z.enum(['json', 'xml']).default('xml').exactOptional() }),
  json: z
    .object({
      facet: z.object({}).exactOptional(),
      params: z
        .object({ fl: z.array(z.string()).exactOptional(), rows: z.int().exactOptional() })
        .exactOptional(),
    })
    .meta({
      examples: [
        '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
      ],
    }),
  response: SolrResponseSchema,
})
