import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({
  'message?': type('string').describe('An error message'),
  'status?': type('number.integer >= 100 & number.integer <= 599').describe('An HTTP status code'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A UTC ISO timestamp'),
}).configure({ ref: 'Error' })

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
})
  .export()
  .HolidaySchema.configure({ ref: 'Holiday' })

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
})
  .export()
  .ProvinceSchema.configure({ ref: 'Province' })

export type Province = typeof ProvinceSchema.infer
