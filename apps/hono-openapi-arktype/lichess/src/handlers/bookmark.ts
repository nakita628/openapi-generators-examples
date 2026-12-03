import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const bookmarkHandler = new Hono().post(
  '/bookmark/:gameId',
  describeRoute({
    operationId: 'bookmarkToggle',
    summary: 'Bookmark a game',
    description:
      'Add or remove a bookmark on a game, for the logged in user.\nBy default, the bookmark is toggled: added if absent, removed if present.\nUse the `v` parameter to explicitly set the bookmark instead, making the request idempotent.\nBookmarked games can be downloaded with the [export your bookmarked games](#tag/games/GET/api/games/export/bookmarks) endpoint.\n',
    tags: ['Games'],
    security: [{ OAuth2: ['preference:write'] }],
    responses: {
      '204': {
        description: 'The bookmark was successfully added or removed.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
      },
    },
  }),
  validator('param', type({ gameId: 'string' })),
  validator(
    'query',
    type({
      'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
