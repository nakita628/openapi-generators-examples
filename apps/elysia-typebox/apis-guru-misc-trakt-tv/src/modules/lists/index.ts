import { Elysia, t } from 'elysia'
import { ListsModel } from './model'

export const lists = new Elysia()
  .get('/lists/popular', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ListsModel.GetPopularListsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get popular lists',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns the most popular lists. Popularity is calculated using total number of likes and comments.',
      operationId: 'Get popular lists',
    },
  })
  .get('/lists/trending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ListsModel.GetTrendingListsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get trending lists',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists with the most likes and comments over the last 7 days.',
      operationId: 'Get trending lists',
    },
  })
  .get('/lists/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetListParams,
    headers: ListsModel.GetListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get list',
      description:
        '#### &#128513; Emojis\n\nReturns a single list. Use the [**/lists/:id/items**](#reference/lists/list-items) method to get the actual items this list contains.\n\n**Note:** You must use an integer `id`, and only public lists will return data.',
      operationId: 'Get list',
    },
  })
  .get('/lists/:id/comments/:sort', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetAllListCommentsParams,
    headers: ListsModel.GetAllListCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get all list comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a list. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, and most `replies`.',
      operationId: 'Get all list comments',
    },
  })
  .get('/lists/:id/items/:type', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetItemsOnAListParams,
    headers: ListsModel.GetItemsOnAListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get items on a list',
      description:
        "#### &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nGet all items on a personal list. Items can be a `movie`, `show`, `season`, `episode`, or `person`. You can optionally specify the `type` parameter with a single value or comma delimited string for multiple item types.\n\n#### Notes\n\nEach list item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nAll list items are sorted by ascending `rank`. We also send `X-Sort-By` and `X-Sort-How` headers which can be used to custom sort the list _**in your app**_ based on the user's preference. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, and `collected`. Values for `X-Sort-How` include `asc` and `desc`.",
      operationId: 'Get items on a list',
    },
  })
  .get('/lists/:id/likes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ListsModel.GetAllUsersWhoLikedAListParams,
    headers: ListsModel.GetAllUsersWhoLikedAListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get all users who liked a list',
      description: '#### &#128196; Pagination\n\nReturns all users who liked a list.',
      operationId: 'Get all users who liked a list',
    },
  })
