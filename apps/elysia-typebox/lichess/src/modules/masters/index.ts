import { Elysia, t } from 'elysia'
import {
  GameColorSchema,
  OpeningExplorerGamePlayerSchema,
  OpeningExplorerMastersSchema,
  OpeningExplorerMastersGameSchema,
  OpeningExplorerOpeningSchema,
} from '../../components/schemas'
import { MastersModel } from './model'

export const masters = new Elysia()
  .model({
    GameColor: GameColorSchema,
    OpeningExplorerGamePlayer: OpeningExplorerGamePlayerSchema,
    OpeningExplorerMasters: OpeningExplorerMastersSchema,
    OpeningExplorerMastersGame: OpeningExplorerMastersGameSchema,
    OpeningExplorerOpening: OpeningExplorerOpeningSchema,
  })
  .get('/masters', ({ query }) => { throw new Error('Not implemented') }, {
    query: MastersModel.openingExplorerMasterQuery,
    response: { 200: 'OpeningExplorerMasters', 400: t.Void() },
    detail: {
      tags: ['Opening Explorer'],
      summary: 'Masters database',
      description:
        '**Endpoint: <https://explorer.lichess.org/masters>**\n\nExample: `curl https://explorer.lichess.org/masters?play=d2d4,d7d5,c2c4,c7c6,c4d5`\n',
      operationId: 'openingExplorerMaster',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/masters/pgn/:gameId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MastersModel.openingExplorerMasterGameParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Opening Explorer'],
      summary: 'OTB master game',
      description:
        '**Endpoint: `https://explorer.lichess.org/masters/pgn/{gameId}`**\n\nExample: `curl https://explorer.lichess.org/masters/pgn/aAbqI4ey`\n',
      operationId: 'openingExplorerMasterGame',
      security: [{ OAuth2: [] }],
    },
  })
