import { t, type UnwrapSchema } from 'elysia'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../../components/schemas'

export const PpaModel = {
  getGamePPAQuery: t.Object({
    year: t.Integer({ minimum: 2001, maximum: 9007199254740991 }),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    excludeGarbageTime: t.Optional(t.Boolean()),
    seasonType: t.Optional(t.String({ default: 'regular' })),
  }),
  getGamePPAResponse200: t.Array(GamePPASchema),
  getPlayerGamePPAQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2013, maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    team: t.Optional(t.String()),
    position: t.Optional(t.String()),
    playerId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    threshold: t.Optional(t.String()),
    excludeGarbageTime: t.Optional(t.Boolean()),
    seasonType: t.Optional(t.String({ default: 'regular' })),
  }),
  getPlayerGamePPAResponse200: t.Array(PlayerGamePPASchema),
  getPlayerSeasonPPAQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2013, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    position: t.Optional(t.String()),
    playerId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    threshold: t.Optional(t.String()),
    excludeGarbageTime: t.Optional(t.Boolean()),
  }),
  getPlayerSeasonPPAResponse200: t.Array(PlayerSeasonPPASchema),
  getPredictedPointsQuery: t.Object({
    down: t.Integer({ minimum: 1, maximum: 4 }),
    distance: t.Integer({ minimum: 1, maximum: 99 }),
  }),
  getPredictedPointsResponse200: t.Array(PredictedPointsSchema),
  getTeamPPAQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    excludeGarbageTime: t.Optional(t.Boolean()),
  }),
  getTeamPPAResponse200: t.Array(TeamPPASchema),
} as const

export type PpaModel = { [k in keyof typeof PpaModel]: UnwrapSchema<(typeof PpaModel)[k]> }
