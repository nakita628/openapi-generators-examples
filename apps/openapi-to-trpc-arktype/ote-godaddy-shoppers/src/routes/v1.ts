import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShopperIdSchema,
  ShopperSchema,
  ShopperStatusSchema,
  SubaccountCreateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ShoppersSubaccount: t.procedure
    .input(SubaccountCreateSchema)
    .output(ShopperIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShoppersShopperId: t.procedure
    .input(type({ shopperId: 'string', 'includes?': "'customerId'[]" }))
    .output(ShopperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShoppersShopperId: t.procedure
    .input(
      type({
        shopperId: 'string',
        'email?': 'string.email',
        'externalId?': 'number.integer',
        'marketId?': type.enumerated(
          'da-DK',
          'de-AT',
          'de-CH',
          'de-DE',
          'el-GR',
          'en-AE',
          'en-AU',
          'en-CA',
          'en-GB',
          'en-HK',
          'en-IE',
          'en-IL',
          'en-IN',
          'en-MY',
          'en-NZ',
          'en-PH',
          'en-PK',
          'en-SG',
          'en-US',
          'en-ZA',
          'es-AR',
          'es-CL',
          'es-CO',
          'es-ES',
          'es-MX',
          'es-PE',
          'es-US',
          'es-VE',
          'fi-FI',
          'fr-BE',
          'fr-CA',
          'fr-CH',
          'fr-FR',
          'hi-IN',
          'id-ID',
          'it-CH',
          'it-IT',
          'ja-JP',
          'ko-KR',
          'mr-IN',
          'nb-NO',
          'nl-BE',
          'nl-NL',
          'pl-PL',
          'pt-BR',
          'pt-PT',
          'ru-RU',
          'sv-SE',
          'ta-IN',
          'th-TH',
          'tr-TR',
          'uk-UA',
          'vi-VN',
          'zh-HK',
          'zh-SG',
          'zh-TW',
        ),
        'nameFirst?': 'string',
        'nameLast?': 'string',
      }),
    )
    .output(ShopperIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShoppersShopperId: t.procedure
    .input(
      type({
        shopperId: type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
        auditClientIp: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShoppersShopperIdFactorsPassword: t.procedure
    .input(
      type({
        shopperId: 'string',
        'secret?': type('string').describe("The secret value used to set a subaccount's password"),
      }),
    )
    .output(ShopperIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShoppersShopperIdStatus: t.procedure
    .input(
      type({
        shopperId: type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
        auditClientIp: 'string',
      }),
    )
    .output(ShopperStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
