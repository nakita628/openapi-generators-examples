import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ErrorSchema = type({
  'message?': type('string').describe('An error message'),
  'status?': type('number.integer >= 100 & number.integer <= 599').describe('An HTTP status code'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A UTC ISO timestamp'),
})

export type Error = typeof ErrorSchema.infer

export const HolidaySchema = scope({
  ProvinceSchema: [
    {
      id: [
        "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
        '@',
        'Canadian province abbreviations',
      ],
      nameEn: ['string', '@', 'English name'],
      nameFr: ['string', '@', 'French name'],
      'nextHoliday?': 'HolidaySchema',
      'optional?': ['1', '@', 'Whether this province optionally observes a given holiday.'],
      'provinces?': 'HolidaySchema[]',
      sourceEn: ['string', '@', 'Name of reference page with public holidays for this region'],
      sourceLink: type('string.url')
        .and(/https+/)
        .describe('URL to public holidays reference for this region'),
    },
    '@',
    'A Canadian province or territory ',
  ],
  HolidaySchema: [
    {
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('ISO date: the literal date of the holiday'),
      federal: [
        '1 | 0',
        '@',
        'Whether this holiday is observed by federally-regulated industries.',
      ],
      id: ['number.integer >= 1 & number.integer <= 32', '@', 'Primary key for a holiday'],
      nameEn: ['string', '@', 'English name'],
      nameFr: ['string', '@', 'French name'],
      observedDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('ISO date: when this holiday is observed'),
      'optional?': [
        '1',
        '@',
        'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
      ],
      'provinces?': 'ProvinceSchema[]',
    },
    '@',
    'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
  ],
}).export().HolidaySchema

export type Holiday = typeof HolidaySchema.infer

export const ProvinceSchema = scope({
  ProvinceSchema: [
    {
      id: [
        "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
        '@',
        'Canadian province abbreviations',
      ],
      nameEn: ['string', '@', 'English name'],
      nameFr: ['string', '@', 'French name'],
      'nextHoliday?': 'HolidaySchema',
      'optional?': ['1', '@', 'Whether this province optionally observes a given holiday.'],
      'provinces?': 'HolidaySchema[]',
      sourceEn: ['string', '@', 'Name of reference page with public holidays for this region'],
      sourceLink: type('string.url')
        .and(/https+/)
        .describe('URL to public holidays reference for this region'),
    },
    '@',
    'A Canadian province or territory ',
  ],
  HolidaySchema: [
    {
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('ISO date: the literal date of the holiday'),
      federal: [
        '1 | 0',
        '@',
        'Whether this holiday is observed by federally-regulated industries.',
      ],
      id: ['number.integer >= 1 & number.integer <= 32', '@', 'Primary key for a holiday'],
      nameEn: ['string', '@', 'English name'],
      nameFr: ['string', '@', 'French name'],
      observedDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('ISO date: when this holiday is observed'),
      'optional?': [
        '1',
        '@',
        'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
      ],
      'provinces?': 'ProvinceSchema[]',
    },
    '@',
    'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
  ],
}).export().ProvinceSchema

export type Province = typeof ProvinceSchema.infer

export const getApiV1Handler = defineHandler({
  response: {
    '~standard': type({
      '_links?': type({
        'holidays?': type({ 'href?': type('string').describe('Domain to get all holidays') }),
        'provinces?': type({ 'href?': type('string').describe('Domain to get all provinces') }),
        'self?': type({ 'href?': type('string').describe('Root domain') }),
        'spec?': type({ 'href?': 'string' }),
      }),
      'message?': type('string').describe('A welcome message'),
    })['~standard'],
  },
})

export const getApiV1HolidaysHandler = defineHandler({
  query: {
    '~standard': type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2016 & number.integer <= 2029'),
      'federal?': "'1' | '0' | 'true' | 'false'",
      'optional?': "'1' | '0' | 'true' | 'false'",
    })['~standard'],
  },
  response: { '~standard': type({ 'holidays?': type(HolidaySchema).array() })['~standard'] },
})

export const getApiV1HolidaysHolidayIdHandler = defineHandler({
  param: {
    '~standard': type({
      holidayId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 32'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2016 & number.integer <= 2029'),
      'optional?': "'1' | '0' | 'true' | 'false'",
    })['~standard'],
  },
  response: { '~standard': type({ 'holiday?': HolidaySchema })['~standard'] },
})

export const getApiV1ProvincesHandler = defineHandler({
  query: {
    '~standard': type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2016 & number.integer <= 2029'),
      'optional?': "'1' | '0' | 'true' | 'false'",
    })['~standard'],
  },
  response: { '~standard': type({ 'provinces?': type(ProvinceSchema).array() })['~standard'] },
})

export const getApiV1ProvincesProvinceIdHandler = defineHandler({
  param: {
    '~standard': type({
      provinceId:
        "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2016 & number.integer <= 2029'),
      'optional?': "'1' | '0' | 'true' | 'false'",
    })['~standard'],
  },
  response: { '~standard': type({ 'province?': ProvinceSchema })['~standard'] },
})

export const getApiV1SpecHandler = defineHandler({})
