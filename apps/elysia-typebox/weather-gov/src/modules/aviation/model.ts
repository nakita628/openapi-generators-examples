import { t, type UnwrapSchema } from 'elysia'

export const AviationModel = {
  cwsuParams: t.Object({
    cwsuId: t.UnionEnum(
      [
        'ZAB',
        'ZAN',
        'ZAU',
        'ZBW',
        'ZDC',
        'ZDV',
        'ZFA',
        'ZFW',
        'ZHU',
        'ZID',
        'ZJX',
        'ZKC',
        'ZLA',
        'ZLC',
        'ZMA',
        'ZME',
        'ZMP',
        'ZNY',
        'ZOA',
        'ZOB',
        'ZSE',
        'ZTL',
      ],
      {
        description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).',
        default: undefined,
      },
    ),
  }),
  cwasParams: t.Object({
    cwsuId: t.UnionEnum(
      [
        'ZAB',
        'ZAN',
        'ZAU',
        'ZBW',
        'ZDC',
        'ZDV',
        'ZFA',
        'ZFW',
        'ZHU',
        'ZID',
        'ZJX',
        'ZKC',
        'ZLA',
        'ZLC',
        'ZMA',
        'ZME',
        'ZMP',
        'ZNY',
        'ZOA',
        'ZOB',
        'ZSE',
        'ZTL',
      ],
      {
        description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).',
        default: undefined,
      },
    ),
  }),
  cwaParams: t.Object({
    cwsuId: t.UnionEnum(
      [
        'ZAB',
        'ZAN',
        'ZAU',
        'ZBW',
        'ZDC',
        'ZDV',
        'ZFA',
        'ZFW',
        'ZHU',
        'ZID',
        'ZJX',
        'ZKC',
        'ZLA',
        'ZLC',
        'ZMA',
        'ZME',
        'ZMP',
        'ZNY',
        'ZOA',
        'ZOB',
        'ZSE',
        'ZTL',
      ],
      {
        description: 'Three-letter identifier for a Center Weather Service Unit (CWSU).',
        default: undefined,
      },
    ),
    date: t.Date({ description: 'Date (in YYYY-MM-DD format).' }),
    sequence: t.Integer({ minimum: 100, maximum: 9007199254740991 }),
  }),
  sigmetQueryQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    date: t.Optional(t.Date({ description: 'Date (in YYYY-MM-DD format).' })),
    atsu: t.Optional(t.String({ pattern: '^[A-Z]{3,4}$', description: 'ATSU Identifier' })),
    sequence: t.Optional(t.String()),
  }),
  sigmetsByATSUParams: t.Object({
    atsu: t.String({ pattern: '^[A-Z]{3,4}$', description: 'ATSU Identifier' }),
  }),
  sigmetsByATSUByDateParams: t.Object({
    atsu: t.String({ pattern: '^[A-Z]{3,4}$', description: 'ATSU Identifier' }),
    date: t.Date({ description: 'Date (in YYYY-MM-DD format).' }),
  }),
  sigmetParams: t.Object({
    atsu: t.String({ pattern: '^[A-Z]{3,4}$', description: 'ATSU Identifier' }),
    date: t.Date({ description: 'Date (in YYYY-MM-DD format).' }),
    time: t.String({
      pattern: '^([01][0-9]|2[0-3])[0-5][0-9]$',
      description: 'A time (in HHMM format). This is always specified in UTC (Zulu) time.',
    }),
  }),
} as const

export type AviationModel = {
  [k in keyof typeof AviationModel]: UnwrapSchema<(typeof AviationModel)[k]>
}
