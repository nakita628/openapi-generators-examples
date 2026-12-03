import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const commentsRouter = t.router({
  postComments: t.procedure
    .input(
      type({
        'comment?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'sharing?': type({ 'medium?': 'boolean', 'tumblr?': 'boolean', 'twitter?': 'boolean' }),
        'spoiler?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsRecentCommentTypeType: t.procedure
    .input(
      type({
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
        'include_replies?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsTrendingCommentTypeType: t.procedure
    .input(
      type({
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
        'include_replies?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsUpdatesCommentTypeType: t.procedure
    .input(
      type({
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
        'include_replies?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCommentsId: t.procedure
    .input(type({ id: 'string', 'comment?': 'string', 'spoiler?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdItem: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommentsIdLike: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCommentsIdLike: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdLikes: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdReplies: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommentsIdReplies: t.procedure
    .input(type({ id: 'string', 'comment?': 'string', 'spoiler?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
