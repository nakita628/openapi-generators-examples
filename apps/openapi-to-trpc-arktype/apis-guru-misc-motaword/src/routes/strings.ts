import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AsyncOperationStatusSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  MachineTranslatedStringsSchema,
  OperationStatusSchema,
  TranslationMemoryUnitSchema,
} from '../components'

const t = initTRPC.create()

export const stringsRouter = t.router({
  getStrings: t.procedure
    .input(
      type({
        'source_language?': 'string',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ClientStringsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStrings: t.procedure
    .input(TranslationMemoryUnitSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStrings: t.procedure
    .input(DeprecatedStringTranslationContentSchema)
    .output(MachineTranslatedStringsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStringsLanguageCodePackage: t.procedure
    .input(
      type({
        languageCode: 'string',
        'async?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AsyncOperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStringsLanguageCodePackageStatus: t.procedure
    .input(type({ languageCode: 'string', async_request_key: 'string' }))
    .output(AsyncOperationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
