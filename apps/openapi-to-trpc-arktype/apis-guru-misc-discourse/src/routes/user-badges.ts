import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userBadgesRouter = t.router({
  getUserBadgesUsernameJson: t.procedure
    .input(type({ username: 'string' }))
    .output(
      type({
        'badge_types?': type(
          type({
            id: 'number.integer',
            name: 'string',
            sort_order: 'number.integer',
            '+': 'reject',
          }),
        ).array(),
        'badges?': type(
          type({
            allow_title: 'boolean',
            badge_grouping_id: 'number.integer',
            badge_type_id: 'number.integer',
            description: 'string',
            enabled: 'boolean',
            grant_count: 'number.integer',
            icon: 'string',
            id: 'number.integer',
            image_url: 'string | null',
            listable: 'boolean',
            manually_grantable: 'boolean',
            multiple_grant: 'boolean',
            name: 'string',
            slug: 'string',
            system: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        'granted_bies?': type(
          type({
            admin: 'boolean',
            avatar_template: 'string',
            flair_name: 'string | null',
            id: 'number.integer',
            moderator: 'boolean',
            name: 'string',
            trust_level: 'number.integer',
            username: 'string',
            '+': 'reject',
          }),
        ).array(),
        user_badges: type(
          type({
            badge_id: 'number.integer',
            can_favorite: 'boolean',
            granted_at: 'string',
            granted_by_id: 'number.integer',
            grouping_position: 'number.integer',
            id: 'number.integer',
            is_favorite: 'string | null',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
