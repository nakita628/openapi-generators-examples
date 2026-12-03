import { Elysia, t } from 'elysia'
import { PackageSearchResultSchema, SearchResultSchema } from '../../components/schemas'
import { SearchperpackageModel } from './model'

export const searchperpackage = new Elysia()
  .model({ PackageSearchResult: PackageSearchResultSchema, SearchResult: SearchResultSchema })
  .get('/searchperpackage', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchperpackageModel.searchperpackageQuery,
    response: { 200: SearchperpackageModel.searchperpackageResponse200, 403: t.Void() },
    detail: {
      tags: ['search'],
      summary: 'Like /search, but aggregates per package',
      description:
        'The search results are currently sorted arbitrarily, but we intend to sort them by ranking eventually: https://github.com/Debian/dcs/blob/51338e934eb7ee18d00c5c18531c0790a83cb698/cmd/dcs-web/querymanager.go#L719',
      operationId: 'searchperpackage',
      security: [{ api_key: [] }],
    },
  })
