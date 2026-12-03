import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserIdForUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'id?': type('string').describe('Unique hash id of the user.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(
      type({
        'allow_notes?': 'boolean',
        'bio?': 'string',
        'followers_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'following_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fullname?': 'string',
        'has_list?': 'boolean',
        'id?': 'string',
        'image_url?': 'string',
        'is_book_author?': 'boolean',
        'is_suspended?': 'boolean',
        'is_writer_program_enrolled?': 'boolean',
        'medium_member_at?': 'string',
        'top_writer_in?': 'string[]',
        'twitter_username?': 'string',
        'username?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdArticles: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'associated_articles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowers: t.procedure
    .input(type({ user_id: 'string', 'count?': 'number.integer' }))
    .output(type({ 'followers?': 'string[]', 'id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowing: t.procedure
    .input(type({ user_id: 'string', 'count?': 'number.integer' }))
    .output(type({ 'following?': 'string[]', 'id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdInterests: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'tags_followed?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdLists: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'lists?': 'string[]', 'user_id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPublications: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'publications?': 'string[]', 'user_id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTopArticles: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'associated_articles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
