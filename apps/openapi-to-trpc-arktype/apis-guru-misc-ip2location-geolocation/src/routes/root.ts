import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        'package?': type.enumerated(
          'WS1',
          'WS2',
          'WS3',
          'WS4',
          'WS5',
          'WS6',
          'WS7',
          'WS8',
          'WS9',
          'WS10',
          'WS11',
          'WS12',
          'WS13',
          'WS14',
          'WS15',
          'WS16',
          'WS17',
          'WS18',
          'WS19',
          'WS20',
          'WS21',
          'WS22',
          'WS23',
          'WS24',
          'WS25',
        ),
        'addon?': type(
          "'continent' | 'country' | 'region' | 'city' | 'geotargeting' | 'country_groupings' | 'time_zone_info'",
        ).array(),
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
        key: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
