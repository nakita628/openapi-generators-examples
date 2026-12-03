import { Elysia, t } from 'elysia'
import {
  GameColorSchema,
  OpeningExplorerGamePlayerSchema,
  OpeningExplorerLichessSchema,
  OpeningExplorerLichessGameSchema,
  OpeningExplorerOpeningSchema,
  SpeedSchema,
} from '../../components/schemas'
import { LichessModel } from './model'

export const lichess = new Elysia()
  .model({
    GameColor: GameColorSchema,
    OpeningExplorerGamePlayer: OpeningExplorerGamePlayerSchema,
    OpeningExplorerLichess: OpeningExplorerLichessSchema,
    OpeningExplorerLichessGame: OpeningExplorerLichessGameSchema,
    OpeningExplorerOpening: OpeningExplorerOpeningSchema,
    Speed: SpeedSchema,
  })
  .get('/lichess', ({ query }) => { throw new Error('Not implemented') }, {
    query: LichessModel.openingExplorerLichessQuery,
    response: { 200: 'OpeningExplorerLichess', 400: t.Void() },
    detail: {
      tags: ['Opening Explorer'],
      summary: 'Lichess games',
      description:
        '**Endpoint: <https://explorer.lichess.org/lichess>**\n\nAggregated rated games from all Lichess players.\n\nExample: `curl https://explorer.lichess.org/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=2200,2500&fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR%20w%20KQkq%20-%200%201`\n',
      operationId: 'openingExplorerLichess',
      security: [{ OAuth2: [] }],
    },
  })
