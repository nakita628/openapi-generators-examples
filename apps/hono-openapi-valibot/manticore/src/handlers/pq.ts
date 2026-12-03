import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PercolateRequestSchema, SearchResponseSchema, ErrorResponseSchema } from '../components'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  describeRoute({
    summary: 'Perform reverse search on a percolate table',
    operationId: 'percolate',
    description:
      "Performs a percolate search.\nThis method must be used only on percolate tables.\nExpects two parameters: the table name and an object with array of documents to be tested.\nAn example of the documents object: ```\n  {\n    \"query\" {\n      \"percolate\": {\n        \"document\": {\n          \"content\":\"sample content\"\n        }\n      }\n    }\n  }\n```\nResponds with an object with matched stored queries:  ```\n  {\n    'timed_out':false,\n    'hits': {\n      'total':2,\n      'max_score':1,\n      'hits': [\n        {\n          'table':'idx_pq_1',\n          '_type':'doc',\n          '_id':'2',\n          '_score':'1',\n          '_source': {\n            'query': {\n              'match':{'title':'some'}\n            }\n          }\n        },\n        {\n          'table':'idx_pq_1',\n          '_type':'doc',\n          '_id':'5',\n          '_score':'1',\n          '_source': {\n            'query': {\n              'ql':'some | none'\n            }\n          }\n        }\n      ]\n    }\n  }\n```\n",
    tags: ['Search'],
    externalDocs: { url: 'https://manual.manticoresearch.com/Updating_documents/UPDATE' },
    responses: {
      '200': {
        description: 'items found',
        content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
      },
      default: {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
  }),
  validator('param', v.object({ table: v.string() })),
  validator('json', PercolateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
