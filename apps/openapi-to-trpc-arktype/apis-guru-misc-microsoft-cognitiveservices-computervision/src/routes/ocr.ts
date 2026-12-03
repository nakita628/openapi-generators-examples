import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OcrResultSchema } from '../components'

const t = initTRPC.create()

export const ocrRouter = t.router({
  postOcr: t.procedure
    .input(
      type({
        detectOrientation: 'boolean',
        'language?': type.enumerated(
          'unk',
          'zh-Hans',
          'zh-Hant',
          'cs',
          'da',
          'nl',
          'en',
          'fi',
          'fr',
          'de',
          'el',
          'hu',
          'it',
          'ja',
          'ko',
          'nb',
          'pl',
          'pt',
          'ru',
          'es',
          'sv',
          'tr',
          'ar',
          'ro',
          'sr-Cyrl',
          'sr-Latn',
          'sk',
        ),
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .output(OcrResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
