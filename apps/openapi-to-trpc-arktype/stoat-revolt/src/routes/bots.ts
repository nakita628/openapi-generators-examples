import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  DiscoverRequestSchema,
  FetchBotResponseSchema,
  FieldsBotSchema,
  IdSchema,
  InviteBotDestinationSchema,
  OwnedBotsResponseSchema,
  PublicBotSchema,
} from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  postBotsCreate: t.procedure
    .input(DataCreateBotSchema)
    .output(BotWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsTargetInvite: t.procedure
    .input(type({ target: IdSchema }))
    .output(PublicBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsTargetInvite: t.procedure
    .input(
      type({
        target: IdSchema,
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        body: InviteBotDestinationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(type({ bot_id: IdSchema }))
    .output(FetchBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure.input(type({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBotsBotId: t.procedure
    .input(
      type({
        bot_id: IdSchema,
        'name?': type(
          type('string')
            .and(/^(\p{L}|[\d_.-])+$/u)
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Bot username'),
        'public?': type('boolean | null').describe('Whether the bot can be added by anyone'),
        'default_permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The permissions the bot will ask to have upon being invited to a server,'),
        'analytics?': type('boolean | null').describe(
          'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        ),
        'interactions_url?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
        )
          .or('null')
          .describe('Interactions URL'),
        'remove?': type(FieldsBotSchema).array().describe('Fields to remove from bot object'),
      }),
    )
    .output(BotWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsMe: t.procedure.output(OwnedBotsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBotsBotIdDiscover: t.procedure
    .input(type({ bot_id: IdSchema }))
    .output(DiscoverRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdDiscover: t.procedure.input(type({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBotsBotIdDiscover: t.procedure.input(type({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
