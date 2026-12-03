import { t, type UnwrapSchema } from 'elysia'
import {
  GameSchema,
  GameMediaSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../../components/schemas'

export const GamesModel = {
  getGamesQuery: t.Object({
    year: t.Integer({ minimum: 1869, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String({ default: 'regular' })),
    team: t.Optional(t.String()),
    home: t.Optional(t.String()),
    away: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    division: t.Optional(t.String()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getGamesResponse200: t.Array(GameSchema),
  getGameMediaQuery: t.Object({
    year: t.Integer({ minimum: 2001, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String()),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    mediaType: t.Optional(t.String()),
    classification: t.Optional(t.String()),
  }),
  getGameMediaResponse200: t.Array(GameMediaSchema),
  getPlayerGameStatsQuery: t.Object({
    year: t.Integer({ minimum: 2001, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String({ default: 'regular' })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    category: t.Optional(t.String()),
    gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPlayerGameStatsResponse200: t.Array(PlayerGameSchema),
  getTeamGameStatsQuery: t.Object({
    year: t.Integer({ minimum: 2001, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String({ default: 'regular' })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    classification: t.Optional(t.String()),
  }),
  getTeamGameStatsResponse200: t.Array(TeamGameSchema),
  getGameWeatherQuery: t.Object({
    gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    seasonType: t.Optional(t.String()),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    classification: t.Optional(t.String()),
  }),
  getGameWeatherResponse200: t.Array(GameWeatherSchema),
} as const

export type GamesModel = { [k in keyof typeof GamesModel]: UnwrapSchema<(typeof GamesModel)[k]> }
