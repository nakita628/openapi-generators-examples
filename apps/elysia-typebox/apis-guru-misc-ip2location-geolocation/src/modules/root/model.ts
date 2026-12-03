import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getQuery: t.Object({
    package: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    addon: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'continent',
            'country',
            'region',
            'city',
            'geotargeting',
            'country_groupings',
            'time_zone_info',
          ],
          { default: undefined },
        ),
        { example: 'continent,country' },
      ),
    ),
    ip: t.String({ example: '8.8.8.8' }),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    lang: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    key: t.String(),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
