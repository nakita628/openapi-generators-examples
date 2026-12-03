import { Elysia } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia().get('/search/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: SearchModel.get_searchParams,
  query: SearchModel.get_searchQuery,
  response: { 200: SearchModel.get_searchResponse200, 401: SearchModel.get_searchResponse401 },
  detail: {
    tags: ['List management'],
    summary: "Search domains in Pi-hole's lists",
    description:
      "Search for domains in Pi-hole's list. The specified domain is automatically converted to lowercase.\nThe optional parameters `N` and `partial` limit the maximum number of returned records and whether partial matches should be returned, respectively.\nThere is a hard upper limit of `N` defined in FTL (currently set to 10,000) to ensure that the response is not too large.\nABP-style entries (`||domain^`) are matched against every parent domain of the search term, for partial and exact searches alike.\nInternational domains names (IDNs) are internally converted to punycode before matching.\n",
    operationId: 'get_search',
  },
})
