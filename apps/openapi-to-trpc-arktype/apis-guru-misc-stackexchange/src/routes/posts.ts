import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const postsRouter = t.router({
  getPosts: t.procedure
    .input(
      type({
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'activity' | 'creation' | 'votes'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIds: t.procedure
    .input(
      type({
        ids: 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'activity' | 'creation' | 'votes'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIdsComments: t.procedure
    .input(
      type({
        ids: 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'creation' | 'votes'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIdsRevisions: t.procedure
    .input(
      type({
        ids: 'string',
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsIdsSuggestedEdits: t.procedure
    .input(
      type({
        ids: 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'creation' | 'approval' | 'rejection'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsIdCommentsAdd: t.procedure
    .input(
      type({
        id: 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
        'body?': 'string',
        'preview?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
