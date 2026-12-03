import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ScopeTypeSchema,
  ReplaceAllObjectsResponseSchema,
  IndexNotFoundResponse,
} from '../components'

export const replaceAllObjectsHandler = new Hono().get(
  '/replaceAllObjects',
  describeRoute({
    tags: ['search'],
    operationId: 'replaceAllObjects',
    summary: 'Replace all records in an index',
    description:
      "This method replaces all records in an index without interrupting ongoing searches.\n\nIt combines [batch](https://www.algolia.com/doc/rest-api/search/batch) and [copy/move](https://www.algolia.com/doc/rest-api/search/operation-index) index operations:\n1. Copy settings, synonyms, and rules to a temporary index.\n2. Add the records from the `objects` parameter to the temporary index.\n3. Replace the original index with the temporary one.\n\nNotes:\n- If there's an error during one of these steps, the temporary index is deleted if your API key has the `deleteIndex` ACL.\n- If your API key restricts access to specific indices, make sure it also grants access to the temporary index `INDEX_NAME_tmp_*` (replace `INDEX_NAME` with the name of your original index).\n- This method is subject to [indexing rate limits](https://support.algolia.com/hc/en-us/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n- The response includes the results of the individual API requests.\n- This method creates a temporary index, which temporarily doubles your record count.\n- Algolia doesn't count the three days with the highest number of records toward your monthly usage.\n",
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(ReplaceAllObjectsResponseSchema) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScopeTypeSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
