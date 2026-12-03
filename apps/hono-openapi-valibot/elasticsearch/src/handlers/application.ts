import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesNameSchema,
  TypesResultSchema,
  SearchApplicationTypesSearchApplicationSchema,
  SearchApplicationTypesSearchApplicationParametersSchema,
  SearchApplicationTypesEventTypeSchema,
  SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema,
  SearchApplicationGetBehavioralAnalytics200Response,
  SearchApplicationSearch200Response,
} from '../components'

export const applicationHandler = new Hono()
  .get(
    '/_application/search_application/:name',
    describeRoute({
      tags: ['search_application'],
      summary: 'Get search application details',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_search_application`\n',
      operationId: 'search-application-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(SearchApplicationTypesSearchApplicationSchema),
              examples: {
                SearchApplicationGetResponseExample1: {
                  description:
                    'A sucessful response from `GET _application/search_application/my-app/`.',
                  value:
                    '{\n  "name": "my-app",\n  "indices": [ "index1", "index2" ],\n  "updated_at_millis": 1682105622204,\n  "template": {\n    "script": {\n      "source": {\n        "query": {\n          "query_string": {\n            "query": "{{query_string}}",\n            "default_field": "{{default_field}}"\n          }\n        }\n      },\n      "lang": "mustache",\n      "options": {\n        "content_type": "application/json;charset=utf-8"\n      },\n      "params": {\n        "query_string": "*",\n        "default_field": "*"\n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/search_application/:name',
    describeRoute({
      tags: ['search_application'],
      summary: 'Create or update a search application',
      description:
        '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_search_application`\n',
      operationId: 'search-application-put',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.object({ result: TypesResultSchema })) },
          },
        },
      },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SearchApplicationTypesSearchApplicationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/search_application/:name',
    describeRoute({
      tags: ['search_application'],
      summary: 'Delete a search application',
      description:
        'Remove a search application and its associated alias. Indices attached to the search application are not removed.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_search_application`\n',
      operationId: 'search-application-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/analytics/:name',
    describeRoute({
      tags: ['analytics'],
      summary: 'Get behavioral analytics collections',
      operationId: 'search-application-get-behavioral-analytics-1',
      responses: { '200': SearchApplicationGetBehavioralAnalytics200Response },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({
        name: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesNameSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_application/analytics/:name',
    describeRoute({
      tags: ['analytics'],
      summary: 'Create a behavioral analytics collection',
      operationId: 'search-application-put-behavioral-analytics',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                SearchApplicationPutBehavioralAnalyticsAnalyticsAcknowledgeResponseBaseSchema,
              ),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_application/analytics/:name',
    describeRoute({
      tags: ['analytics'],
      summary: 'Delete a behavioral analytics collection',
      description: 'The associated data stream is also deleted.',
      operationId: 'search-application-delete-behavioral-analytics',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/analytics',
    describeRoute({
      tags: ['analytics'],
      summary: 'Get behavioral analytics collections',
      operationId: 'search-application-get-behavioral-analytics',
      responses: { '200': SearchApplicationGetBehavioralAnalytics200Response },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/search_application',
    describeRoute({
      tags: ['search_application'],
      summary: 'Get search applications',
      description:
        'Get information about search applications.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_application`\n',
      operationId: 'search-application-list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.number(),
                  results: v.array(SearchApplicationTypesSearchApplicationSchema),
                }),
              ),
              examples: {
                SearchApplicationsListResponseExample1: {
                  description:
                    'A succesful response from `GET _application/search_application?from=0&size=3&q=app*` returns the first three search applications whose names start with `app`.',
                  value:
                    '{\n  "count": 2,\n  "results": [\n    {\n      "name": "app-1",\n      "updated_at_millis": 1690981129366\n    },\n    {\n      "name": "app-2",\n      "updated_at_millis": 1691501823939\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        q: v.optional(v.string()),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/analytics/:collection_name/event/:event_type',
    describeRoute({
      tags: ['analytics'],
      summary: 'Create a behavioral analytics collection event',
      externalDocs: {
        description: 'About behavioral analytics events',
        url: 'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/behavioral-analytics-event-reference.html',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/post-analytics-collection-event.html',
      },
      operationId: 'search-application-post-behavioral-analytics-event',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ accepted: v.boolean(), event: v.optional(v.object({})) }),
              ),
            },
          },
        },
        '202': { description: '\nEvent has been accepted and will be ingested.' },
        '400': {
          description:
            '\nEither the event type is unknown or the event payload contains invalid data.',
        },
        '404': { description: '\nAnalytics collection does not exist.' },
      },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({
        collection_name: TypesNameSchema,
        event_type: SearchApplicationTypesEventTypeSchema,
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          debug: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_render_query',
    describeRoute({
      tags: ['search_application'],
      summary: 'Render a search application query',
      description:
        "Generate an Elasticsearch query using the specified query parameters and the search template associated with the search application or a default template if none is specified.\nIf a parameter used in the search template is not specified in `params`, the parameter's default value will be used.\nThe API returns the specific Elasticsearch query that would be generated and run by calling the search application search API.\n\nYou must have `read` privileges on the backing alias of the search application.",
      operationId: 'search-application-render-query',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(v.object({})),
              examples: {
                SearchApplicationsRenderQueryResponseExample1: {
                  description:
                    'A successful response for generating a query for a search application. The `from`, `size`, and `explain` parameters were not specified in the request, so the default values specified in the search template are used.',
                  value:
                    '{\n  "from": 0,\n  "size": 10,\n  "query": {\n    "multi_match": {\n      "query": "my first query",\n      "fields": [\n        "description^1.0",\n        "title^5.0"\n      ]\n    }\n  },\n  "explain": false\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator('json', v.partial(v.object({ params: v.record(v.string(), v.object({})) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_application/search_application/:name/_search',
    describeRoute({
      tags: ['search_application'],
      summary: 'Run a search application search',
      description:
        'Generate and run an Elasticsearch query that uses the specified query parameteter and the search template associated with the search application or default template.\nUnspecified template parameters are assigned their default values if applicable.',
      operationId: 'search-application-search',
      responses: { '200': SearchApplicationSearch200Response },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Query parameters specific to this request, which will override any defaults specified in the template.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_application/search_application/:name/_search',
    describeRoute({
      tags: ['search_application'],
      summary: 'Run a search application search',
      description:
        'Generate and run an Elasticsearch query that uses the specified query parameteter and the search template associated with the search application or default template.\nUnspecified template parameters are assigned their default values if applicable.',
      operationId: 'search-application-search-1',
      responses: { '200': SearchApplicationSearch200Response },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Query parameters specific to this request, which will override any defaults specified in the template.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
