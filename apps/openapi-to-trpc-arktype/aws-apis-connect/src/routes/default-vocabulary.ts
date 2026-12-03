import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociateDefaultVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const defaultVocabularyRouter = t.router({
  putDefaultVocabularyInstanceIdLanguageCode: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        LanguageCode: type.enumerated(
          'ar-AE',
          'de-CH',
          'de-DE',
          'en-AB',
          'en-AU',
          'en-GB',
          'en-IE',
          'en-IN',
          'en-US',
          'en-WL',
          'es-ES',
          'es-US',
          'fr-CA',
          'fr-FR',
          'hi-IN',
          'it-IT',
          'ja-JP',
          'ko-KR',
          'pt-BR',
          'pt-PT',
          'zh-CN',
          'en-NZ',
          'en-ZA',
        ),
        'VocabularyId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
          ),
      }),
    )
    .output(AssociateDefaultVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
