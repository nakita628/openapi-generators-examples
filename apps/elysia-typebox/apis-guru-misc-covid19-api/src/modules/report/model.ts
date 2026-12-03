import { t, type UnwrapSchema } from 'elysia'

export const ReportModel = {
  getDailyReportAllCountriesQuery: t.Object({
    date: t.String(),
    'date-format': t.Optional(
      t.UnionEnum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'], {
        default: 'YYYY-MM-DD',
      }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getDailyReportAllCountriesResponse200: t.Array(
    t.Object({
      country: t.Optional(t.String()),
      date: t.Optional(t.String()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      province: t.Optional(
        t.Array(
          t.Object({
            active: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      ),
    }),
  ),
  getDailyReportByCountryCodeQuery: t.Object({
    code: t.String(),
    date: t.String(),
    'date-format': t.Optional(
      t.UnionEnum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'], {
        default: 'YYYY-MM-DD',
      }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getDailyReportByCountryCodeResponse200: t.Array(
    t.Object({
      country: t.Optional(t.String()),
      date: t.Optional(t.String()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      province: t.Optional(
        t.Array(
          t.Object({
            active: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      ),
    }),
  ),
  getDailyReportByCountryNameQuery: t.Object({
    name: t.String(),
    date: t.String(),
    'date-format': t.Optional(
      t.UnionEnum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'], {
        default: 'YYYY-MM-DD',
      }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getDailyReportByCountryNameResponse200: t.Array(
    t.Object({
      country: t.Optional(t.String()),
      date: t.Optional(t.String()),
      latitude: t.Optional(t.Number({ format: 'float' })),
      longitude: t.Optional(t.Number({ format: 'float' })),
      province: t.Optional(
        t.Array(
          t.Object({
            active: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      ),
    }),
  ),
  getDailyReportTotalsQuery: t.Object({
    date: t.Optional(t.String()),
    'date-format': t.Optional(
      t.UnionEnum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'], {
        default: 'YYYY-MM-DD',
      }),
    ),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: 'json' })),
  }),
  getDailyReportTotalsResponse200: t.Array(
    t.Object({
      active: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      critical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      date: t.Optional(t.String()),
      deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
} as const

export type ReportModel = { [k in keyof typeof ReportModel]: UnwrapSchema<(typeof ReportModel)[k]> }
