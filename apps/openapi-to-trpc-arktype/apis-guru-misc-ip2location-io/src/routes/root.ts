import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        key: 'string',
        ip: 'string',
        'format?': "'json' | 'xml'",
        'lang?': type.enumerated(
          'ar',
          'cs',
          'da',
          'de',
          'en',
          'es',
          'et',
          'fi',
          'fr',
          'ga',
          'it',
          'ja',
          'ko',
          'ms',
          'nl',
          'pt',
          'ru',
          'sv',
          'tr',
          'vi',
          'zh-cn',
          'zh-tw',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
