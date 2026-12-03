import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SolrResponseSchema } from '../components'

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

export const selectHandler = new Hono()
  .get(
    '/select',
    describeRoute({
      description:
        'GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.',
      operationId: 'solrquery_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SolrResponseSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SolrResponseSchema)) },
          },
          description: 'Query performed successfully',
        },
        '400': { description: 'BAD_REQUEST' },
        '401': { description: 'UNAUTHORIZED' },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT_FOUND' },
        '409': { description: 'CONFLICT' },
        '415': { description: 'UNSUPPORTED_MEDIA_TYPE' },
        '500': { description: 'SERVER_ERROR' },
        '503': { description: 'SERVICE_UNAVAILABLE' },
        '510': { description: 'INVALID_STATE          ' },
      },
      summary: 'Apache Solr powered search',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          fq: Type.Optional(Type.String()),
          fl: Type.Optional(Type.String()),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          wt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml'), Type.Literal('csv')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/select',
    describeRoute({
      description:
        'POST is more complex to use, but also allows for much for complex and lengthy queries.',
      operationId: 'solrquery_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SolrResponseSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SolrResponseSchema)) },
          },
          description: 'Query performed successfully',
        },
        '400': { description: 'BAD_REQUEST' },
        '401': { description: 'UNAUTHORIZED' },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT_FOUND' },
        '409': { description: 'CONFLICT' },
        '415': { description: 'UNSUPPORTED_MEDIA_TYPE' },
        '500': { description: 'SERVER_ERROR' },
        '503': { description: 'SERVICE_UNAVAILABLE' },
        '510': { description: 'INVALID_STATE' },
      },
      summary: 'Apache Solr powered search',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
