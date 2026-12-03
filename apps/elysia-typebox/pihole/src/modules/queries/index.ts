import { Elysia } from 'elysia'
import { QueriesModel } from './model'

export const queries = new Elysia()
  .get('/queries', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueriesModel.get_queriesQuery,
    response: {
      200: QueriesModel.get_queriesResponse200,
      401: QueriesModel.get_queriesResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get queries',
      description:
        'Request query details.\nQuery parameters may be used to limit the number of results.\n\nBy default, this API callback returns the most recent 100 queries.\nThis can be changed using the parameter `length`.\n\nThis callback allows for fine-grained filtering by various parameters.\nAll query parameters are all optional and can be combined in any way:\n\n- Only show queries *from* a given timestamp on: Use parameter `from`\n- Only show queries *until* a given timestamp: Use parameter `until`\n- Only show queries sent to a specific upstream destination (may also be `cache`, `blocklist`, or `permitted`): Use parameter `upstream`\n- Only show queries for specific domains: Use parameter `domain`\n- Only show queries for specific clients: Use parameter `client`\n\nBy default, the returned queries always start at the most recent query.\nThis can be changed by supplying the parameter `cursor`.\nEach result of this API callback contains a `cursor` pointing the beginning of the next `length` queries chunk.\nThis provides a very fast and lightweight server-side pagination implementation.\n\nIf wildcards are supported for a parameter, you may specify `*` at any position in the parameter to match any number of characters.\n',
      operationId: 'get_queries',
    },
  })
  .get('/queries/suggestions', () => { throw new Error('Not implemented') }, {
    response: {
      200: QueriesModel.get_suggestionsResponse200,
      401: QueriesModel.get_suggestionsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get query filter suggestions',
      description:
        'This endpoint provides suggestions for filters suitable to be used with /queries\n',
      operationId: 'get_suggestions',
    },
  })
