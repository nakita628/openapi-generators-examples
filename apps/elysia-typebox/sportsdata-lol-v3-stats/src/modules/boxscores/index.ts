import { Elysia } from 'elysia'
import {
  BoxScoreSchema,
  ChampionInfoSchema,
  GameSchema,
  ItemSchema,
  MatchSchema,
  MatchBanSchema,
  PlayerGameSchema,
  PlayerMatchSchema,
  SpellSchema,
  TeamGameSchema,
  TeamMatchSchema,
} from '../../components/schemas'
import { BoxscoresModel } from './model'

export const boxscores = new Elysia()
  .model({
    BoxScore: BoxScoreSchema,
    ChampionInfo: ChampionInfoSchema,
    Game: GameSchema,
    Item: ItemSchema,
    Match: MatchSchema,
    MatchBan: MatchBanSchema,
    PlayerGame: PlayerGameSchema,
    PlayerMatch: PlayerMatchSchema,
    Spell: SpellSchema,
    TeamGame: TeamGameSchema,
    TeamMatch: TeamMatchSchema,
  })
  .get('/:format/BoxScores/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresModel.BoxScoresByDateParams,
    response: { 200: BoxscoresModel.BoxScoresByDateResponse200 },
    detail: {
      tags: [],
      summary: 'Box Scores by Date',
      description: 'Games by Date',
      operationId: 'BoxScoresByDate',
    },
  })
