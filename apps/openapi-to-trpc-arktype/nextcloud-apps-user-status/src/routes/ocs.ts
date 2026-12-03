import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsUserStatusApiV1Heartbeat: t.procedure
    .input(type({ status: type('string').describe('Only online, away') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1PredefinedStatuses: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(PredefinedSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1Statuses: t.procedure
    .input(
      type({
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'offset?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        ).or('null'),
        'lastId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        ).or('null'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(PublicSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1StatusesUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PublicSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1UserStatus: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusStatus: t.procedure
    .input(type({ statusType: type('string').describe('The new status type') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefined: t.procedure
    .input(
      type({
        messageId: type('string').describe('ID of the predefined message'),
        'clearAt?': type(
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
          .describe('When the message should be cleared'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustom: t.procedure
    .input(
      type({
        'statusIcon?': type('string | null').describe('Icon of the status'),
        'message?': type('string | null').describe('Message of the status'),
        'clearAt?': type(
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
          .describe('When the message should be cleared'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId: t.procedure
    .input(type({ messageId: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(PrivateSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
