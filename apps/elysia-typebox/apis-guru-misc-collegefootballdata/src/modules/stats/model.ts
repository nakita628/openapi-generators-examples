import { t, type UnwrapSchema } from 'elysia'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../../components/schemas'

export const StatsModel = {
  getStatCategoriesResponse200: t.Array(t.String()),
  getAdvancedTeamGameStatsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    team: t.Optional(t.String()),
    opponent: t.Optional(t.String()),
    excludeGarbageTime: t.Optional(t.Boolean()),
    seasonType: t.Optional(t.String()),
  }),
  getAdvancedTeamGameStatsResponse200: t.Array(AdvancedGameStatSchema),
  getPlayerSeasonStatsQuery: t.Object({
    year: t.Integer({ maximum: 9007199254740991 }),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    startWeek: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    endWeek: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    seasonType: t.Optional(t.String()),
    category: t.Optional(t.String()),
  }),
  getPlayerSeasonStatsResponse200: t.Array(PlayerSeasonStatSchema),
  getTeamSeasonStatsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    startWeek: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    endWeek: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
  }),
  getTeamSeasonStatsResponse200: t.Array(TeamSeasonStatSchema),
  getAdvancedTeamSeasonStatsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2001, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    excludeGarbageTime: t.Optional(t.Boolean()),
    startWeek: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    endWeek: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
  }),
  getAdvancedTeamSeasonStatsResponse200: t.Array(AdvancedSeasonStatSchema),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
