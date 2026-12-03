import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
  validator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
  validator('query', z.object({ v: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
