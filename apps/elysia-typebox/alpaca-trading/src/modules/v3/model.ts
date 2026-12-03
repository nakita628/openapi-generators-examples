import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  CalendarParams: t.Object({
    market: t.UnionEnum(
      [
        'BMO',
        'BNYM',
        'BOATS',
        'CEUX',
        'CHIX',
        'HKEX',
        'IEX',
        'IEXG',
        'ISE',
        'LSE',
        'MTA',
        'MTAA',
        'NASDAQ',
        'NYSE',
        'OCEA',
        'OPRA',
        'OTC',
        'OTCM',
        'SIFMA',
        'TADAWUL',
        'XAMS',
        'XBRU',
        'XDUB',
        'XETR',
        'XETRA',
        'XHKG',
        'XLIS',
        'XLON',
        'XNAS',
        'XNYS',
        'XPAR',
        'XSAU',
      ],
      { description: 'The market identifier (MIC, BIC, or acronym).', default: undefined },
    ),
  }),
  CalendarQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    timezone: t.Optional(t.Literal('UTC')),
  }),
  ClockQuery: t.Object({ markets: t.Optional(t.String()), time: t.Optional(t.Date()) }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
