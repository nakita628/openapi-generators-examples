import { t, type UnwrapSchema } from 'elysia'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../../components/schemas'

export const RatingsModel = {
  getEloRatingsQuery: t.Object({
    year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getEloRatingsResponse200: t.Array(TeamEloRatingSchema),
  getSPRatingsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 1970, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
  }),
  getSPRatingsResponse200: t.Array(TeamSPRatingSchema),
  getConferenceSPRatingsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 1970, maximum: 9007199254740991 })),
    conference: t.Optional(t.String()),
  }),
  getConferenceSPRatingsResponse200: t.Array(ConferenceSPRatingSchema),
  getSRSRatingsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 1897, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getSRSRatingsResponse200: t.Array(TeamSRSRatingSchema),
} as const

export type RatingsModel = {
  [k in keyof typeof RatingsModel]: UnwrapSchema<(typeof RatingsModel)[k]>
}
