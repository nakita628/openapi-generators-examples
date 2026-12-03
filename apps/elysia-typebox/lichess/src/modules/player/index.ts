import { Elysia, t } from 'elysia'
import { PlayerModel } from './model'

export const player = new Elysia().get('/player', ({ query }) => { throw new Error('Not implemented') }, {
  query: PlayerModel.openingExplorerPlayerQuery,
  response: { 200: t.Void(), 400: t.Void(), 503: t.Void() },
  detail: {
    tags: ['Opening Explorer'],
    summary: 'Player games',
    description:
      '**Endpoint: <https://explorer.lichess.org/player>**\n\nGames of a Lichess player.\n\nResponds with a stream of [newline delimited JSON](#description/streaming-with-nd-json). Will start indexing\non demand, immediately respond with the current results, and stream\nmore updates until indexing is complete. The stream is throttled\nand deduplicated. Empty lines may be sent to avoid timeouts.\n\nWill index new games at most once per minute, and revisit previously\nongoing games at most once every day.\n\nExample: `curl https://explorer.lichess.org/player?player=revoof&color=white&play=d2d4,d7d5&recentGames=1`\n',
    operationId: 'openingExplorerPlayer',
    security: [{ OAuth2: [] }],
  },
})
