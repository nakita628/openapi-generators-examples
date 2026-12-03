import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const DatasetSchema = Schema.Struct({
  dataEntry: Schema.optionalKey(Schema.Struct({})),
  feature: Schema.optionalKey(Schema.Struct({})),
  model_uri: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'Dataset' })

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const FacetSchema = Schema.Struct({ facet: Schema.optionalKey(Schema.Struct({})) }).annotate(
  { identifier: 'Facet' },
)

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
}).annotate({ identifier: 'Investigation' })

export type Investigation = Schema.Schema.Type<typeof InvestigationSchema>

export const SolrQuerySchema = Schema.Struct({
  facet: Schema.optionalKey(Schema.String),
  filter: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sort: Schema.optionalKey(Schema.Boolean),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'SolrQuery' })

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
}).annotate({ identifier: 'SolrResponse' })

export type SolrResponse = Schema.Schema.Type<typeof SolrResponseSchema>

export const SubstanceSchema = Schema.Struct({
  substance: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'Substance' })

export type Substance = Schema.Schema.Type<typeof SubstanceSchema>

export const SubstanceCompositionSchema = Schema.Struct({
  composition: Schema.optionalKey(Schema.Struct({})),
  feature: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'SubstanceComposition' })

export type SubstanceComposition = Schema.Schema.Type<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = Schema.Struct({
  study: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'SubstanceStudy' })

export type SubstanceStudy = Schema.Schema.Type<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = Schema.Struct({
  facet: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'SubstanceStudySummary' })

export type SubstanceStudySummary = Schema.Schema.Type<typeof SubstanceStudySummarySchema>

export const AmbitDatabaseIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
  ),
)

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
      ),
    },
  },
  description: 'a JSON object with Solr query parameters',
}
