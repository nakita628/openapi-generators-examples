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
import { BoxscoreModel } from './model'

export const boxscore = new Elysia()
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
  .get('/:format/BoxScore/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoreModel.BoxScoreParams,
    response: { 200: BoxscoreModel.BoxScoreResponse200 },
    detail: {
      tags: [],
      summary: 'Box Score',
      description: 'Games by Date',
      operationId: 'BoxScore',
    },
  })
