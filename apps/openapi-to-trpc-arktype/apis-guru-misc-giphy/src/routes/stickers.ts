import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const stickersRouter = t.router({
  getStickersRandom: t.procedure
    .input(type({ 'tag?': 'string', 'rating?': 'string' }))
    .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersSearch: t.procedure
    .input(
      type({
        q: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rating?': 'string',
        'lang?': 'string',
      }),
    )
    .output(
      type({
        'data?': type(GifSchema).array(),
        'meta?': MetaSchema,
        'pagination?': PaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersTranslate: t.procedure
    .input(type({ s: 'string' }))
    .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStickersTrending: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rating?': 'string',
      }),
    )
    .output(
      type({
        'data?': type(GifSchema).array(),
        'meta?': MetaSchema,
        'pagination?': PaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
