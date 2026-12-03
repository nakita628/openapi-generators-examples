import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    z.object({
      package: z
        .enum([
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
        ])
        .exactOptional(),
      addon: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'continent',
              'country',
              'region',
              'city',
              'geotargeting',
              'country_groupings',
              'time_zone_info',
            ]),
          ),
        )
        .meta({ examples: ['continent,country'] })
        .exactOptional(),
      ip: z.string().meta({ examples: ['8.8.8.8'] }),
      format: z.enum(['json', 'xml']).exactOptional(),
      lang: z
        .enum([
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
        ])
        .exactOptional(),
      key: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
