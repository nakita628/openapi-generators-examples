import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChannelUnreadSchema, OptionsFetchSettingsSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncSettingsFetch: t.procedure
    .input(OptionsFetchSettingsSchema)
    .output(
      type({
        '[string]': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('unknown[] == 2')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncSettingsSet: t.procedure
    .input(
      type({
        'timestamp?': type(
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
          .describe('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
        body: type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncUnreads: t.procedure.output(type(ChannelUnreadSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
