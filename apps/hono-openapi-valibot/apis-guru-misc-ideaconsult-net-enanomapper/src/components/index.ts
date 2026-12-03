import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      dataEntry: v.object({}),
      feature: v.object({}),
      model_uri: v.string(),
      query: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Dataset' }),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const FacetSchema = v.pipe(
  v.partial(v.object({ facet: v.object({}) })),
  v.metadata({ ref: 'Facet' }),
)

export type Facet = v.InferOutput<typeof FacetSchema>

export const InvestigationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Investigation' }),
)

export type Investigation = v.InferOutput<typeof InvestigationSchema>

export const SolrQuerySchema = v.pipe(
  v.partial(
    v.object({
      facet: v.string(),
      filter: v.string(),
      query: v.string(),
      rows: v.pipe(v.number(), v.integer()),
      sort: v.boolean(),
      start: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'SolrQuery' }),
)

export type SolrQuery = v.InferOutput<typeof SolrQuerySchema>

export const SolrResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SolrResponse' }),
)

export type SolrResponse = v.InferOutput<typeof SolrResponseSchema>

export const SubstanceSchema = v.pipe(
  v.partial(v.object({ substance: v.object({}) })),
  v.metadata({ ref: 'Substance' }),
)

export type Substance = v.InferOutput<typeof SubstanceSchema>

export const SubstanceCompositionSchema = v.pipe(
  v.partial(v.object({ composition: v.object({}), feature: v.object({}) })),
  v.metadata({ ref: 'SubstanceComposition' }),
)

export type SubstanceComposition = v.InferOutput<typeof SubstanceCompositionSchema>

export const SubstanceStudySchema = v.pipe(
  v.partial(v.object({ study: v.object({}) })),
  v.metadata({ ref: 'SubstanceStudy' }),
)

export type SubstanceStudy = v.InferOutput<typeof SubstanceStudySchema>

export const SubstanceStudySummarySchema = v.pipe(
  v.partial(v.object({ facet: v.object({}) })),
  v.metadata({ ref: 'SubstanceStudySummary' }),
)

export type SubstanceStudySummary = v.InferOutput<typeof SubstanceStudySummarySchema>

export const AmbitDatabaseIdParamsSchema = resolver(
  v.optional(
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
)

export const QueryBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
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
      ),
    },
  },
  description: 'a JSON object with Solr query parameters',
}
