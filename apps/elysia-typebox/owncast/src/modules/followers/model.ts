import { t, type UnwrapSchema } from 'elysia'

export const FollowersModel = {
  GetFollowersQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items to skip before starting to collect the result set',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The numbers of items to return' }),
    ),
  }),
} as const

export type FollowersModel = {
  [k in keyof typeof FollowersModel]: UnwrapSchema<(typeof FollowersModel)[k]>
}
