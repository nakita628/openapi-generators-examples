import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An error message',
      jsonSchemaExamples: ['Error: No holiday with id “100”'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(100),
      Schema.isLessThanOrEqualTo(599),
    ).annotate({ description: 'An HTTP status code', jsonSchemaExamples: [404] }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A UTC ISO timestamp',
      jsonSchemaExamples: ['2020-04-27T05:41:10.710Z'],
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

type HolidayType = {
  date: string
  federal: 1 | 0
  id: number
  nameEn: string
  nameFr: string
  observedDate: string
  optional?: 1
  provinces?: readonly Schema.Schema.Type<typeof ProvinceSchema>[]
}

export const HolidaySchema: Schema.Codec<HolidayType, unknown> = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'ISO date: the literal date of the holiday',
    jsonSchemaExamples: ['2020-12-26'],
  }),
  federal: Schema.Literals([1, 0]).annotate({
    description: 'Whether this holiday is observed by federally-regulated industries.',
  }),
  id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(32),
  ).annotate({ description: 'Primary key for a holiday', jsonSchemaExamples: [2] }),
  nameEn: Schema.String.annotate({
    description: 'English name',
    jsonSchemaExamples: ['Louis Riel Day'],
  }),
  nameFr: Schema.String.annotate({
    description: 'French name',
    jsonSchemaExamples: ['Journée Louis Riel'],
  }),
  observedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'ISO date: when this holiday is observed',
    jsonSchemaExamples: ['2020-12-28'],
  }),
  optional: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description:
        'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
    }),
  ),
  provinces: Schema.optionalKey(Schema.Array(Schema.suspend(() => ProvinceSchema))),
}).annotate({
  description:
    'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
})

export type Holiday = Schema.Schema.Type<typeof HolidaySchema>

type ProvinceType = {
  id: 'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'
  nameEn: string
  nameFr: string
  nextHoliday?: Schema.Schema.Type<typeof HolidaySchema>
  optional?: 1
  provinces?: readonly Schema.Schema.Type<typeof HolidaySchema>[]
  sourceEn: string
  sourceLink: string
}

export const ProvinceSchema: Schema.Codec<ProvinceType, unknown> = Schema.Struct({
  id: Schema.Literals([
    'AB',
    'BC',
    'MB',
    'NB',
    'NL',
    'NS',
    'NT',
    'NU',
    'ON',
    'PE',
    'QC',
    'SK',
    'YT',
  ]).annotate({ description: 'Canadian province abbreviations', jsonSchemaExamples: ['MB'] }),
  nameEn: Schema.String.annotate({ description: 'English name', jsonSchemaExamples: ['Manitoba'] }),
  nameFr: Schema.String.annotate({ description: 'French name', jsonSchemaExamples: ['Manitoba'] }),
  nextHoliday: Schema.optionalKey(Schema.suspend(() => HolidaySchema)),
  optional: Schema.optionalKey(
    Schema.Literal(1).annotate({
      description: 'Whether this province optionally observes a given holiday.',
    }),
  ),
  provinces: Schema.optionalKey(Schema.Array(Schema.suspend(() => HolidaySchema))),
  sourceEn: Schema.String.annotate({
    description: 'Name of reference page with public holidays for this region',
    jsonSchemaExamples: ['What are the general holidays in Manitoba?'],
  }),
  sourceLink: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.isPattern(/https+/),
  ).annotate({
    description: 'URL to public holidays reference for this region',
    jsonSchemaExamples: [
      'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
    ],
  }),
}).annotate({ description: 'A Canadian province or territory ' })

export type Province = Schema.Schema.Type<typeof ProvinceSchema>

export const getApiV1Handler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _links: Schema.optionalKey(
        Schema.Struct({
          holidays: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Domain to get all holidays',
                  jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/holidays'],
                }),
              ),
            }),
          ),
          provinces: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Domain to get all provinces',
                  jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/provinces'],
                }),
              ),
            }),
          ),
          self: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Root domain',
                  jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/'],
                }),
              ),
            }),
          ),
          spec: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['https://canada-holidays.ca/api/v1/spec'],
                }),
              ),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A welcome message',
          jsonSchemaExamples: ['Hello / Bonjour!'],
        }),
      ),
    }),
  ),
})

export const getApiV1HolidaysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2016),
          Schema.isLessThanOrEqualTo(2029),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
      federal: Schema.optionalKey(Schema.Literals(['1', '0', 'true', 'false'])),
      optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ holidays: Schema.optionalKey(Schema.Array(HolidaySchema)) }),
  ),
})

export const getApiV1HolidaysHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      holidayId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(32))
        .annotate({ jsonSchemaExamples: [2] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2016),
          Schema.isLessThanOrEqualTo(2029),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
      optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ holiday: Schema.optionalKey(HolidaySchema) }),
  ),
})

export const getApiV1ProvincesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2016),
          Schema.isLessThanOrEqualTo(2029),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
      optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ provinces: Schema.optionalKey(Schema.Array(ProvinceSchema)) }),
  ),
})

export const getApiV1ProvincesProvinceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provinceId: Schema.Literals([
        'AB',
        'BC',
        'MB',
        'NB',
        'NL',
        'NS',
        'NT',
        'NU',
        'ON',
        'PE',
        'QC',
        'SK',
        'YT',
      ]).annotate({ jsonSchemaExamples: ['MB'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2016),
          Schema.isLessThanOrEqualTo(2029),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2023))),
      optional: Schema.Literals(['1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ province: Schema.optionalKey(ProvinceSchema) }),
  ),
})

export const getApiV1SpecHandler = defineHandler({})
