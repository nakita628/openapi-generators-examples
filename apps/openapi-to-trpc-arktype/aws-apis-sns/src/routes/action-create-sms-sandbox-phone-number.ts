import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateSMSSandboxPhoneNumberRouter = t.router({
  getActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      type({
        PhoneNumber: type('string')
          .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'LanguageCode?': type(
          "'en-US' | 'en-GB' | 'es-419' | 'es-ES' | 'de-DE' | 'fr-CA' | 'fr-FR' | 'it-IT' | 'ja-JP' | 'pt-BR' | 'kr-KR' | 'zh-CN' | 'zh-TW'",
        ).describe('Supported language code for sending OTP message'),
        Action: "'CreateSMSSandboxPhoneNumber'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(type({ Action: "'CreateSMSSandboxPhoneNumber'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
