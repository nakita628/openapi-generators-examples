import { Hono } from 'hono'
import {
  getSuggestionsHandler,
  getSuggestionsConfigurationHandler,
  putSuggestionsConfigurationHandler,
  getSuggestionsConfigurationAutoapprovalToggleHandler,
  putSuggestionsConfigurationAutoapprovalToggleHandler,
  putSuggestionsConfigurationAutoapprovalToggleSellerSellerIdHandler,
  getSuggestionsConfigurationSellerSellerIdHandler,
  putSuggestionsConfigurationSellerSellerIdHandler,
  putSuggestionsMatchesActionActionNameHandler,
  getSuggestionsSellerIdSellerSkuIdHandler,
  putSuggestionsSellerIdSellerSkuIdHandler,
  deleteSuggestionsSellerIdSellerSkuIdHandler,
  getSuggestionsSellerIdSellerskuidVersionsHandler,
  getSuggestionsSellerIdSellerskuidVersionsVersionHandler,
  putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidHandler,
} from '../routes'

export const suggestionsHandler = new Hono()
  .get(
    '/suggestions',
    getSuggestionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suggestions/configuration',
    getSuggestionsConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/suggestions/configuration',
    putSuggestionsConfigurationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suggestions/configuration/autoapproval/toggle',
    getSuggestionsConfigurationAutoapprovalToggleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle',
    putSuggestionsConfigurationAutoapprovalToggleHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    putSuggestionsConfigurationAutoapprovalToggleSellerSellerIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/suggestions/configuration/seller/:sellerId',
    getSuggestionsConfigurationSellerSellerIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/suggestions/configuration/seller/:sellerId',
    putSuggestionsConfigurationSellerSellerIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/suggestions/matches/action/:actionName',
    putSuggestionsMatchesActionActionNameHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suggestions/:sellerId/:sellerSkuId',
    getSuggestionsSellerIdSellerSkuIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId',
    putSuggestionsSellerIdSellerSkuIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/suggestions/:sellerId/:sellerSkuId',
    deleteSuggestionsSellerIdSellerSkuIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions',
    getSuggestionsSellerIdSellerskuidVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions/:version',
    getSuggestionsSellerIdSellerskuidVersionsVersionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/suggestions/:sellerId/:sellerskuid/versions/:version/matches/:matchid',
    putSuggestionsSellerIdSellerskuidVersionsVersionMatchesMatchidHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
