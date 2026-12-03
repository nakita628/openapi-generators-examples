import { t, type UnwrapSchema } from 'elysia'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../../components/schemas'

export const PlayerModel = {
  getTransferPortalQuery: t.Object({ year: t.Integer({ maximum: 9007199254740991 }) }),
  getTransferPortalResponse200: t.Array(PortalPlayerSchema),
  getReturningProductionQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2014, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getReturningProductionResponse200: t.Array(ReturningProductionSchema),
  playerSearchQuery: t.Object({
    searchTerm: t.String(),
    position: t.Optional(t.String()),
    team: t.Optional(t.String()),
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
  }),
  playerSearchResponse200: t.Array(PlayerSearchResultSchema),
  getPlayerUsageQuery: t.Object({
    year: t.Integer({ minimum: 2013, maximum: 9007199254740991, default: 2022 }),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    position: t.Optional(t.String()),
    playerId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    excludeGarbageTime: t.Optional(t.Boolean()),
  }),
  getPlayerUsageResponse200: t.Array(PlayerUsageSchema),
} as const

export type PlayerModel = { [k in keyof typeof PlayerModel]: UnwrapSchema<(typeof PlayerModel)[k]> }
