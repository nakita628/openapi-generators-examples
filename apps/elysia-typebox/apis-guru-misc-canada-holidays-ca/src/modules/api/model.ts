import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, HolidaySchema, ProvinceSchema } from '../../components/schemas'

export const ApiModel = {
  RootResponse200: t.Object({
    _links: t.Optional(
      t.Object({
        holidays: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://canada-holidays.ca/api/v1/holidays',
                description: 'Domain to get all holidays',
              }),
            ),
          }),
        ),
        provinces: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://canada-holidays.ca/api/v1/provinces',
                description: 'Domain to get all provinces',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://canada-holidays.ca/api/v1/',
                description: 'Root domain',
              }),
            ),
          }),
        ),
        spec: t.Optional(
          t.Object({
            href: t.Optional(t.String({ example: 'https://canada-holidays.ca/api/v1/spec' })),
          }),
        ),
      }),
    ),
    message: t.Optional(
      t.String({ example: 'Hello / Bonjour!', description: 'A welcome message' }),
    ),
  }),
  HolidaysQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2016, maximum: 2029, default: 2023 })),
    federal: t.Optional(t.UnionEnum(['1', '0', 'true', 'false'], { default: undefined })),
    optional: t.Optional(t.UnionEnum(['1', '0', 'true', 'false'], { default: 'false' })),
  }),
  HolidaysResponse200: t.Object({ holidays: t.Optional(t.Array(HolidaySchema)) }),
  HolidayParams: t.Object({ holidayId: t.Integer({ minimum: 1, maximum: 32, example: 2 }) }),
  HolidayQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2016, maximum: 2029, default: 2023 })),
    optional: t.Optional(t.UnionEnum(['1', '0', 'true', 'false'], { default: 'false' })),
  }),
  HolidayResponse200: t.Object({ holiday: t.Optional(HolidaySchema) }),
  HolidayResponse400: t.Object({ error: t.Optional(ErrorSchema) }),
  ProvincesQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2016, maximum: 2029, default: 2023 })),
    optional: t.Optional(t.UnionEnum(['1', '0', 'true', 'false'], { default: 'false' })),
  }),
  ProvincesResponse200: t.Object({ provinces: t.Optional(t.Array(ProvinceSchema)) }),
  ProvinceParams: t.Object({
    provinceId: t.UnionEnum(
      ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'],
      { example: 'MB', default: undefined },
    ),
  }),
  ProvinceQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2016, maximum: 2029, default: 2023 })),
    optional: t.Optional(t.UnionEnum(['1', '0', 'true', 'false'], { default: 'false' })),
  }),
  ProvinceResponse200: t.Object({ province: t.Optional(ProvinceSchema) }),
  ProvinceResponse400: t.Object({ error: t.Optional(ErrorSchema) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
