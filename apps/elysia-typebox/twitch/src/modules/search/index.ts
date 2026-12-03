import { Elysia, t } from 'elysia'
import {
  CategorySchema,
  ChannelSchema,
  SearchCategoriesResponseSchema,
  SearchChannelsResponseSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    Category: CategorySchema,
    Channel: ChannelSchema,
    SearchCategoriesResponse: SearchCategoriesResponseSchema,
    SearchChannelsResponse: SearchChannelsResponseSchema,
  })
  .get('/search/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchCategoriesQuery,
    response: { 200: 'SearchCategoriesResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Gets the games or categories that match the specified query.',
      description:
        'Gets the games or categories that match the specified query.\n\nTo match, the category’s name must contain all parts of the query string. For example, if the query string is 42, the response includes any category name that contains 42 in the title. If the query string is a phrase like _love computer_, the response includes any category name that contains the words love and computer anywhere in the name. The comparison is case insensitive.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'search-categories',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/search/channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchChannelsQuery,
    response: { 200: 'SearchChannelsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Search'],
      summary:
        'Gets the channels that match the specified query and have streamed content within the past 6 months.',
      description:
        'Gets the channels that match the specified query and have streamed content within the past 6 months.\n\nThe fields that the API uses for comparison depends on the value that the _live\\_only_ query parameter is set to. If _live\\_only_ is **false**, the API matches on the broadcaster’s login name. However, if _live\\_only_ is **true**, the API matches on the broadcaster’s name and category name.\n\nTo match, the beginning of the broadcaster’s name or category must match the query string. The comparison is case insensitive. If the query string is angel\\_of\\_death, it matches all names that begin with angel\\_of\\_death. However, if the query string is a phrase like _angel of death_, it matches to names starting with angelofdeath or names starting with angel\\_of\\_death.\n\nBy default, the results include both live and offline channels. To get only live channels set the _live\\_only_ query parameter to **true**.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'search-channels',
      security: [{ twitch_auth: [] }],
    },
  })
