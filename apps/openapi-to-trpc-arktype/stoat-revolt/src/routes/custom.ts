import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const customRouter = t.router({
  getCustomEmojiEmojiId: t.procedure
    .input(type({ emoji_id: IdSchema }))
    .output(EmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomEmojiEmojiId: t.procedure
    .input(
      type({
        emoji_id: 'string',
        name: type('string')
          .and(/^[a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Server name'),
        parent: EmojiParentSchema.describe('Parent information'),
        'nsfw?': type('boolean').describe('Whether the emoji is mature'),
      }),
    )
    .output(EmojiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomEmojiEmojiId: t.procedure.input(type({ emoji_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCustomEmojiEmojiId: t.procedure
    .input(
      type({
        emoji_id: IdSchema,
        'name?': type(
          type('string')
            .and(/^[a-z0-9_]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Emoji name'),
      }),
    )
    .output(EmojiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
