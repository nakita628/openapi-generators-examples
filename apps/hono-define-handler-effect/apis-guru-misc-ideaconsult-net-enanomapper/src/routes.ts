import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DatasetSchema = Schema.Struct({
  dataEntry: Schema.optionalKey(Schema.Struct({})),
  feature: Schema.optionalKey(Schema.Struct({})),
  model_uri: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.Struct({})),
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const FacetSchema = Schema.Struct({ facet: Schema.optionalKey(Schema.Struct({})) })

export type Facet = Schema.Schema.Type<typeof FacetSchema>

export const InvestigationSchema = Schema.Struct({
  _childDocuments_: Schema.optionalKey(Schema.Struct({})),
  assay: Schema.optionalKey(Schema.String),
  document_uuid: Schema.optionalKey(Schema.String),
  effectendpoint: Schema.optionalKey(Schema.String),
  endpoint: Schema.optionalKey(Schema.String),
  endpointcategory: Schema.optionalKey(Schema.String),
  err: Schema.optionalKey(Schema.Number),
  errQualifier: Schema.optionalKey(Schema.String),
  guidance: Schema.optionalKey(Schema.String),
  investigation: Schema.optionalKey(Schema.String),
  loQualifier: Schema.optionalKey(Schema.String),
  loValue: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  owner_name: Schema.optionalKey(Schema.String),
  publicname: Schema.optionalKey(Schema.String),
  reference: Schema.optionalKey(Schema.String),
  reference_owner: Schema.optionalKey(Schema.String),
  reference_year: Schema.optionalKey(Schema.String),
  resulttype: Schema.optionalKey(Schema.String),
  s_uuid: Schema.optionalKey(Schema.String),
  studyResultType: Schema.optionalKey(Schema.String),
  substanceType: Schema.optionalKey(Schema.String),
  textValue: Schema.optionalKey(Schema.String),
  topcategory: Schema.optionalKey(Schema.String),
  type_s: Schema.optionalKey(Schema.String),
  unit: Schema.optionalKey(Schema.String),
  upQualifier: Schema.optionalKey(Schema.String),
  upValue: Schema.optionalKey(Schema.Number),
  updated: Schema.optionalKey(Schema.String),
})

export type Investigation = Schema.Schema.Type<typeof InvestigationSchema>

export const SolrQuerySchema = Schema.Struct({
  facet: Schema.optionalKey(Schema.String),
  filter: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sort: Schema.optionalKey(Schema.Boolean),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SolrQuery = Schema.Schema.Type<typeof SolrQuerySchema>

export const SolrResponseSchema = Schema.Struct({
  response: Schema.optionalKey(
    Schema.Struct({
      docs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      maxScore: Schema.optionalKey(Schema.Number),
      numFound: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  responseHeader: Schema.optionalKey(
    Schema.Struct({
      QTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      params: Schema.optionalKey(Schema.Struct({})),
      status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      zkConnected: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type SolrResponse = Schema.Schema.Type<typeof SolrResponseSchema>

export const SubstanceSchema = Schema.Struct({ substance: Schema.optionalKey(Schema.Struct({})) })

export type Substance = Schema.Schema.Type<typeof SubstanceSchema>

export const SubstanceCompositionSchema = Schema.Struct({
  composition: Schema.optionalKey(Schema.Struct({})),
  feature: Schema.optionalKey(Schema.Struct({})),
})

export type SubstanceComposition = Schema.Schema.Type<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = Schema.Struct({ study: Schema.optionalKey(Schema.Struct({})) })

export type SubstanceStudy = Schema.Schema.Type<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = Schema.Struct({
  facet: Schema.optionalKey(Schema.Struct({})),
})

export type SubstanceStudySummary = Schema.Schema.Type<typeof SubstanceStudySummarySchema>

export const AmbitDatabaseIdParamsSchema = Schema.Literals([
  'calibrate',
  'enanomapper',
  'enpra',
  'marina',
  'nanogenotox',
  'nanoinformatix',
  'nanoreg1',
  'nanoreg2',
  'nanotest',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1')))

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        facet: Schema.optionalKey(Schema.Struct({})),
        params: Schema.optionalKey(
          Schema.Struct({
            fl: Schema.optionalKey(Schema.Array(Schema.String)),
            rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
        ],
      }),
    },
  },
  description: 'a JSON object with Solr query parameters',
}

export const getEnmDbInvestigationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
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
      search: Schema.String,
      inchikey: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvestigationSchema),
})

export const getEnmDbQueryCompoundTermRepresentationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
      term: Schema.Literals(['search', 'url', 'inchikey']),
      representation: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      b64search: Schema.optionalKey(Schema.String),
      casesens: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      bundle_uri: Schema.optionalKey(Schema.String),
      sameas: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getEnmDbQuerySimilarityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      b64search: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['smiles', 'mol', 'url'])),
      threshold: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      dataset_uri: Schema.optionalKey(Schema.String),
      filterBySubstance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      bundle_uri: Schema.optionalKey(Schema.String),
      sameas: Schema.optionalKey(Schema.String),
      mol: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getEnmDbQuerySmartsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      b64search: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['smiles', 'mol', 'url'])),
      dataset_uri: Schema.optionalKey(Schema.String),
      filterBySubstance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      bundle_uri: Schema.optionalKey(Schema.String),
      sameas: Schema.optionalKey(Schema.String),
      mol: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getEnmDbQueryStudyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      top: Schema.optionalKey(Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
      category: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacetSchema),
})

export const getEnmDbSubstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Literals([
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
      ),
      compound_uri: Schema.optionalKey(Schema.String),
      bundle_uri: Schema.optionalKey(Schema.String),
      addDummySubstance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      studysummary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubstanceSchema),
})

export const getEnmDbSubstanceUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
      uuid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'property_uris[]': Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubstanceSchema),
})

export const getEnmDbSubstanceUuidCompositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
      uuid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubstanceCompositionSchema),
})

export const getEnmDbSubstanceUuidStructuresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
      uuid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getEnmDbSubstanceUuidStudyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
      uuid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      top: Schema.optionalKey(Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
      category: Schema.optionalKey(Schema.String),
      property_uri: Schema.optionalKey(Schema.String),
      property: Schema.optionalKey(Schema.String),
      investigation_uuid: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubstanceStudySchema),
})

export const getEnmDbSubstanceUuidStudySummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      db: Schema.Literals([
        'calibrate',
        'enanomapper',
        'enpra',
        'marina',
        'nanogenotox',
        'nanoinformatix',
        'nanoreg1',
        'nanoreg2',
        'nanotest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
      uuid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      top: Schema.optionalKey(Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE'])),
      category: Schema.optionalKey(Schema.String),
      property_uri: Schema.optionalKey(Schema.String),
      property: Schema.optionalKey(Schema.String),
      result: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pagesize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubstanceStudySummarySchema),
})

export const getSelectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      fq: Schema.optionalKey(Schema.String),
      fl: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      rows: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      wt: Schema.Literals(['json', 'xml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SolrResponseSchema),
})

export const postSelectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wt: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      facet: Schema.optionalKey(Schema.Struct({})),
      params: Schema.optionalKey(
        Schema.Struct({
          fl: Schema.optionalKey(Schema.Array(Schema.String)),
          rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(SolrResponseSchema),
})
