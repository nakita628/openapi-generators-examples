import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DatasetSchema = Type.Object(
  {
    dataEntry: Type.Optional(Type.Object({})),
    feature: Type.Optional(Type.Object({})),
    model_uri: Type.Optional(Type.String()),
    query: Type.Optional(Type.Object({})),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const FacetSchema = Type.Object({ facet: Type.Optional(Type.Object({})) }, { ref: 'Facet' })

export type Facet = Static<typeof FacetSchema>

export const InvestigationSchema = Type.Object(
  {
    _childDocuments_: Type.Optional(Type.Object({})),
    assay: Type.Optional(Type.String()),
    document_uuid: Type.Optional(Type.String()),
    effectendpoint: Type.Optional(Type.String()),
    endpoint: Type.Optional(Type.String()),
    endpointcategory: Type.Optional(Type.String()),
    err: Type.Optional(Type.Number()),
    errQualifier: Type.Optional(Type.String()),
    guidance: Type.Optional(Type.String()),
    investigation: Type.Optional(Type.String()),
    loQualifier: Type.Optional(Type.String()),
    loValue: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    owner_name: Type.Optional(Type.String()),
    publicname: Type.Optional(Type.String()),
    reference: Type.Optional(Type.String()),
    reference_owner: Type.Optional(Type.String()),
    reference_year: Type.Optional(Type.String()),
    resulttype: Type.Optional(Type.String()),
    s_uuid: Type.Optional(Type.String()),
    studyResultType: Type.Optional(Type.String()),
    substanceType: Type.Optional(Type.String()),
    textValue: Type.Optional(Type.String()),
    topcategory: Type.Optional(Type.String()),
    type_s: Type.Optional(Type.String()),
    unit: Type.Optional(Type.String()),
    upQualifier: Type.Optional(Type.String()),
    upValue: Type.Optional(Type.Number()),
    updated: Type.Optional(Type.String()),
  },
  { ref: 'Investigation' },
)

export type Investigation = Static<typeof InvestigationSchema>

export const SolrQuerySchema = Type.Object(
  {
    facet: Type.Optional(Type.String()),
    filter: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    rows: Type.Optional(Type.Integer()),
    sort: Type.Optional(Type.Boolean()),
    start: Type.Optional(Type.Integer()),
  },
  { ref: 'SolrQuery' },
)

export type SolrQuery = Static<typeof SolrQuerySchema>

export const SolrResponseSchema = Type.Object(
  {
    response: Type.Optional(
      Type.Object({
        docs: Type.Optional(Type.Array(Type.Object({}))),
        maxScore: Type.Optional(Type.Number()),
        numFound: Type.Optional(Type.Integer()),
        start: Type.Optional(Type.Integer()),
      }),
    ),
    responseHeader: Type.Optional(
      Type.Object({
        QTime: Type.Optional(Type.Integer()),
        params: Type.Optional(Type.Object({})),
        status: Type.Optional(Type.Integer()),
        zkConnected: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'SolrResponse' },
)

export type SolrResponse = Static<typeof SolrResponseSchema>

export const SubstanceSchema = Type.Object(
  { substance: Type.Optional(Type.Object({})) },
  { ref: 'Substance' },
)

export type Substance = Static<typeof SubstanceSchema>

export const SubstanceCompositionSchema = Type.Object(
  { composition: Type.Optional(Type.Object({})), feature: Type.Optional(Type.Object({})) },
  { ref: 'SubstanceComposition' },
)

export type SubstanceComposition = Static<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = Type.Object(
  { study: Type.Optional(Type.Object({})) },
  { ref: 'SubstanceStudy' },
)

export type SubstanceStudy = Static<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = Type.Object(
  { facet: Type.Optional(Type.Object({})) },
  { ref: 'SubstanceStudySummary' },
)

export type SubstanceStudySummary = Static<typeof SubstanceStudySummarySchema>

export const AmbitDatabaseIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('calibrate'),
          Type.Literal('enanomapper'),
          Type.Literal('enpra'),
          Type.Literal('marina'),
          Type.Literal('nanogenotox'),
          Type.Literal('nanoinformatix'),
          Type.Literal('nanoreg1'),
          Type.Literal('nanoreg2'),
          Type.Literal('nanotest'),
        ],
        { default: 'nanoreg1' },
      ),
    ),
  ),
)

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              facet: Type.Optional(Type.Object({})),
              params: Type.Optional(
                Type.Object({
                  fl: Type.Optional(Type.Array(Type.String())),
                  rows: Type.Optional(Type.Integer()),
                }),
              ),
            },
            {
              examples: [
                '{\n  "params": {\n    "fl": [\n      "[child parentFilter=type_s:substance childFilter=type_s:composition limit=100]",\n      "dbtag_hss",\n      "name:name_hs",\n      "publicname:publicname_hs",\n      "owner_name:owner_name_hs",\n      "substanceType:substanceType_hs",\n      "s_uuid:s_uuid_hs",\n      "content:content_hss",\n      "SUMMARY.*"\n    ],\n    "rows": 20\n  },\n  "facet": {\n    "owner_name": {\n      "type": "terms",\n      "field": "owner_name_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "owner_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_owner": {\n      "type": "terms",\n      "field": "reference_owner_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_owner_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "substanceType": {\n      "type": "terms",\n      "field": "substanceType_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "substanceType_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "nm_name": {\n      "type": "terms",\n      "field": "publicname_s",\n      "mincount": 451,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "nm_name_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "protocol": {\n      "type": "terms",\n      "field": "guidance_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "protocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "method": {\n      "type": "terms",\n      "field": "E.method_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "method_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "cell": {\n      "type": "terms",\n      "field": "E.cell_type_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "cell_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "species": {\n      "type": "terms",\n      "field": "E.animal_model_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "species_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "route": {\n      "type": "terms",\n      "field": "E.exposure_route_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "route_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "interpretation": {\n      "type": "terms",\n      "field": "MEDIUM_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "interpretation_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "dprotocol": {\n      "type": "terms",\n      "field": "Dispersion protocol_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "dprotocol_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference_year": {\n      "type": "terms",\n      "field": "reference_year_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_year_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "reference": {\n      "type": "terms",\n      "field": "reference_s",\n      "mincount": 2,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "reference_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "release": {\n      "type": "terms",\n      "field": "updated_s",\n      "mincount": 1,\n      "limit": -1,\n      "domain": {\n        "excludeTags": "release_tag",\n        "blockChildren": "type_s:substance"\n      }\n    },\n    "topcategory": {\n      "type": "terms",\n      "field": "topcategory_s",\n      "mincount": 1,\n      "limit": -1,\n      "facet": {\n        "min": "min(loValue_d)",\n        "max": "max(loValue_d)",\n        "avg": "avg(loValue_d)",\n        "endpointcategory": {\n          "type": "terms",\n          "field": "endpointcategory_s",\n          "mincount": 1,\n          "limit": -1,\n          "facet": {\n            "min": "min(loValue_d)",\n            "max": "max(loValue_d)",\n            "avg": "avg(loValue_d)",\n            "effectendpoint": {\n              "type": "terms",\n              "field": "effectendpoint_s",\n              "mincount": 1,\n              "limit": -1,\n              "facet": {\n                "min": "min(loValue_d)",\n                "max": "max(loValue_d)",\n                "avg": "avg(loValue_d)",\n                "unit": {\n                  "type": "terms",\n                  "field": "unit_s",\n                  "mincount": 1,\n                  "limit": -1,\n                  "facet": {\n                    "min": "min(loValue_d)",\n                    "max": "max(loValue_d)",\n                    "avg": "avg(loValue_d)"\n                  }\n                }\n              }\n            }\n          }\n        }\n      },\n      "domain": {\n        "blockChildren": "type_s:substance"\n      }\n    }\n  }\n}\n',
              ],
            },
          ),
        ),
      ),
    },
  },
  description: 'a JSON object with Solr query parameters',
}
