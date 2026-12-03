import { Elysia, t } from 'elysia'
import { BookmarkModel } from './model'

export const bookmark = new Elysia().post('/bookmark/:gameId', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: BookmarkModel.bookmarkToggleParams,
  query: BookmarkModel.bookmarkToggleQuery,
  response: { 204: t.Void() },
  detail: {
    tags: ['Games'],
    summary: 'Bookmark a game',
    description:
      'Add or remove a bookmark on a game, for the logged in user.\nBy default, the bookmark is toggled: added if absent, removed if present.\nUse the `v` parameter to explicitly set the bookmark instead, making the request idempotent.\nBookmarked games can be downloaded with the [export your bookmarked games](#tag/games/GET/api/games/export/bookmarks) endpoint.\n',
    operationId: 'bookmarkToggle',
    security: [{ OAuth2: ['preference:write'] }],
  },
})
