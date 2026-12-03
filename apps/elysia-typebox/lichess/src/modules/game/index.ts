import { Elysia } from 'elysia'
import {
  FlairSchema,
  GameColorSchema,
  GameJsonSchema,
  GameMoveAnalysisSchema,
  GameOpeningSchema,
  GamePgnSchema,
  GamePlayerAiSchema,
  GamePlayerUserSchema,
  GamePlayersSchema,
  GameStatusNameSchema,
  LightUserSchema,
  PatronSchema,
  PatronColorSchema,
  SpeedSchema,
  TitleSchema,
  VariantKeySchema,
} from '../../components/schemas'
import { GameModel } from './model'

export const game = new Elysia()
  .model({
    Flair: FlairSchema,
    GameColor: GameColorSchema,
    GameJson: GameJsonSchema,
    GameMoveAnalysis: GameMoveAnalysisSchema,
    GameOpening: GameOpeningSchema,
    GamePgn: GamePgnSchema,
    GamePlayerAi: GamePlayerAiSchema,
    GamePlayerUser: GamePlayerUserSchema,
    GamePlayers: GamePlayersSchema,
    GameStatusName: GameStatusNameSchema,
    LightUser: LightUserSchema,
    Patron: PatronSchema,
    PatronColor: PatronColorSchema,
    Speed: SpeedSchema,
    Title: TitleSchema,
    VariantKey: VariantKeySchema,
  })
  .get('/game/export/:gameId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GameModel.gamePgnParams,
    query: GameModel.gamePgnQuery,
    headers: GameModel.gamePgnHeaders,
    response: { 200: GameModel.gamePgnResponse200 },
    detail: {
      tags: ['Games'],
      summary: 'Export one game',
      description:
        'Download one game in either PGN or JSON format.\nOngoing games are delayed by 3 moves, as to prevent cheat bots from using this API.\n',
      operationId: 'gamePgn',
    },
  })
