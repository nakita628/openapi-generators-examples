import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'An error message',
        examples: ['Error: No holiday with id “100”'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({
        minimum: 100,
        maximum: 599,
        description: 'An HTTP status code',
        examples: [404],
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A UTC ISO timestamp',
        examples: ['2020-04-27T05:41:10.710Z'],
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const HolidaySchema = Type.Cyclic(
  {
    ProvinceSchema: Type.Object(
      {
        id: Type.Union(
          [
            Type.Literal('AB'),
            Type.Literal('BC'),
            Type.Literal('MB'),
            Type.Literal('NB'),
            Type.Literal('NL'),
            Type.Literal('NS'),
            Type.Literal('NT'),
            Type.Literal('NU'),
            Type.Literal('ON'),
            Type.Literal('PE'),
            Type.Literal('QC'),
            Type.Literal('SK'),
            Type.Literal('YT'),
          ],
          { description: 'Canadian province abbreviations', examples: ['MB'] },
        ),
        nameEn: Type.String({ description: 'English name', examples: ['Manitoba'] }),
        nameFr: Type.String({ description: 'French name', examples: ['Manitoba'] }),
        nextHoliday: Type.Optional(Type.Ref('HolidaySchema')),
        optional: Type.Optional(
          Type.Literal(1, {
            description: 'Whether this province optionally observes a given holiday.',
          }),
        ),
        provinces: Type.Optional(Type.Array(Type.Ref('HolidaySchema'))),
        sourceEn: Type.String({
          description: 'Name of reference page with public holidays for this region',
          examples: ['What are the general holidays in Manitoba?'],
        }),
        sourceLink: Type.String({
          format: 'uri',
          pattern: 'https+',
          description: 'URL to public holidays reference for this region',
          examples: [
            'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
          ],
        }),
      },
      { description: 'A Canadian province or territory ' },
    ),
    HolidaySchema: Type.Object(
      {
        date: Type.String({
          format: 'date',
          description: 'ISO date: the literal date of the holiday',
          examples: ['2020-12-26'],
        }),
        federal: Type.Union([Type.Literal(1), Type.Literal(0)], {
          description: 'Whether this holiday is observed by federally-regulated industries.',
        }),
        id: Type.Integer({
          minimum: 1,
          maximum: 32,
          description: 'Primary key for a holiday',
          examples: [2],
        }),
        nameEn: Type.String({ description: 'English name', examples: ['Louis Riel Day'] }),
        nameFr: Type.String({ description: 'French name', examples: ['Journée Louis Riel'] }),
        observedDate: Type.String({
          format: 'date',
          description: 'ISO date: when this holiday is observed',
          examples: ['2020-12-28'],
        }),
        optional: Type.Optional(
          Type.Literal(1, {
            description:
              'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
          }),
        ),
        provinces: Type.Optional(Type.Array(Type.Ref('ProvinceSchema'))),
      },
      {
        description:
          'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
      },
    ),
  },
  'HolidaySchema',
  { ref: 'Holiday' },
)

export type Holiday = Static<typeof HolidaySchema>

export const ProvinceSchema = Type.Cyclic(
  {
    HolidaySchema: Type.Object(
      {
        date: Type.String({
          format: 'date',
          description: 'ISO date: the literal date of the holiday',
          examples: ['2020-12-26'],
        }),
        federal: Type.Union([Type.Literal(1), Type.Literal(0)], {
          description: 'Whether this holiday is observed by federally-regulated industries.',
        }),
        id: Type.Integer({
          minimum: 1,
          maximum: 32,
          description: 'Primary key for a holiday',
          examples: [2],
        }),
        nameEn: Type.String({ description: 'English name', examples: ['Louis Riel Day'] }),
        nameFr: Type.String({ description: 'French name', examples: ['Journée Louis Riel'] }),
        observedDate: Type.String({
          format: 'date',
          description: 'ISO date: when this holiday is observed',
          examples: ['2020-12-28'],
        }),
        optional: Type.Optional(
          Type.Literal(1, {
            description:
              'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
          }),
        ),
        provinces: Type.Optional(Type.Array(Type.Ref('ProvinceSchema'))),
      },
      {
        description:
          'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
      },
    ),
    ProvinceSchema: Type.Object(
      {
        id: Type.Union(
          [
            Type.Literal('AB'),
            Type.Literal('BC'),
            Type.Literal('MB'),
            Type.Literal('NB'),
            Type.Literal('NL'),
            Type.Literal('NS'),
            Type.Literal('NT'),
            Type.Literal('NU'),
            Type.Literal('ON'),
            Type.Literal('PE'),
            Type.Literal('QC'),
            Type.Literal('SK'),
            Type.Literal('YT'),
          ],
          { description: 'Canadian province abbreviations', examples: ['MB'] },
        ),
        nameEn: Type.String({ description: 'English name', examples: ['Manitoba'] }),
        nameFr: Type.String({ description: 'French name', examples: ['Manitoba'] }),
        nextHoliday: Type.Optional(Type.Ref('HolidaySchema')),
        optional: Type.Optional(
          Type.Literal(1, {
            description: 'Whether this province optionally observes a given holiday.',
          }),
        ),
        provinces: Type.Optional(Type.Array(Type.Ref('HolidaySchema'))),
        sourceEn: Type.String({
          description: 'Name of reference page with public holidays for this region',
          examples: ['What are the general holidays in Manitoba?'],
        }),
        sourceLink: Type.String({
          format: 'uri',
          pattern: 'https+',
          description: 'URL to public holidays reference for this region',
          examples: [
            'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
          ],
        }),
      },
      { description: 'A Canadian province or territory ' },
    ),
  },
  'ProvinceSchema',
  { ref: 'Province' },
)

export type Province = Static<typeof ProvinceSchema>
