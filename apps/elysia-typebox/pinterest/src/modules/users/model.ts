import { t, type UnwrapSchema } from 'elysia'
import { InterestSchema } from '../../components/schemas'

export const UsersModel = {
  userAccountFollowedInterestsParams: t.Object({
    username: t.String({ pattern: '(?!^\\d+$)^.+$' }),
  }),
  userAccountFollowedInterestsQuery: t.Object({
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  userAccountFollowedInterestsResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(InterestSchema),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
