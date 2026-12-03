import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      type({
        'inname?': 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'popular' | 'activity' | 'name'",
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
  getTagsModeratorOnly: t.procedure
    .input(
      type({
        'inname?': 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'popular' | 'activity' | 'name'",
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
  getTagsRequired: t.procedure
    .input(
      type({
        'inname?': 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'popular' | 'activity' | 'name'",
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
  getTagsSynonyms: t.procedure
    .input(
      type({
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'creation' | 'applied' | 'activity'",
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
  getTagsTagsFaq: t.procedure
    .input(
      type({
        tags: 'string',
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
  getTagsTagsInfo: t.procedure
    .input(
      type({
        tags: 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'popular' | 'activity' | 'name'",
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
  getTagsTagsRelated: t.procedure
    .input(
      type({
        tags: 'string',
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
  getTagsTagsSynonyms: t.procedure
    .input(
      type({
        tags: 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'creation' | 'applied' | 'activity'",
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
  getTagsTagsWikis: t.procedure
    .input(
      type({
        tags: 'string',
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
  getTagsTagTopAnswerersPeriod: t.procedure
    .input(
      type({
        tag: 'string',
        period: "'all_time' | 'month'",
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
  getTagsTagTopAskersPeriod: t.procedure
    .input(
      type({
        tag: 'string',
        period: "'all_time' | 'month'",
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
})
