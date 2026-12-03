import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(type({ 'region?': 'string', lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelBroadcasts: t.procedure
    .input(
      type({
        channel: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
        per_page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'from?': 'string',
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelHighlights: t.procedure
    .input(
      type({
        channel: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'live?': 'boolean',
        'mixin?': "'live' | 'promotions'",
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelProgrammes: t.procedure
    .input(
      type({
        channel: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelScheduleDate: t.procedure
    .input(
      type({
        channel: 'string',
        date: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
