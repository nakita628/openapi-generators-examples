import { t } from 'elysia'

export const ErrorSchema = t.Object(
  {
    message: t.Optional(
      t.String({ example: 'Error: No holiday with id “100”', description: 'An error message' }),
    ),
    status: t.Optional(
      t.Integer({ minimum: 100, maximum: 599, example: 404, description: 'An HTTP status code' }),
    ),
    timestamp: t.Optional(
      t.Date({ example: '2020-04-27T05:41:10.710Z', description: 'A UTC ISO timestamp' }),
    ),
  },
  { title: 'Error' },
)

export const HolidaySchema = t.Recursive((Self) =>
  t.Object(
    {
      date: t.Date({
        example: '2020-12-26',
        description: 'ISO date: the literal date of the holiday',
      }),
      federal: t.UnionEnum([1, 0], {
        description: 'Whether this holiday is observed by federally-regulated industries.',
        default: undefined,
      }),
      id: t.Integer({
        minimum: 1,
        maximum: 32,
        example: 2,
        description: 'Primary key for a holiday',
      }),
      nameEn: t.String({ example: 'Louis Riel Day', description: 'English name' }),
      nameFr: t.String({ example: 'Journée Louis Riel', description: 'French name' }),
      observedDate: t.Date({
        example: '2020-12-28',
        description: 'ISO date: when this holiday is observed',
      }),
      optional: t.Optional(
        t.Literal(1, {
          description:
            'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
        }),
      ),
      provinces: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.UnionEnum(
                ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'],
                {
                  example: 'MB',
                  description: 'Canadian province abbreviations',
                  default: undefined,
                },
              ),
              nameEn: t.String({ example: 'Manitoba', description: 'English name' }),
              nameFr: t.String({ example: 'Manitoba', description: 'French name' }),
              nextHoliday: t.Optional(Self),
              optional: t.Optional(
                t.Literal(1, {
                  description: 'Whether this province optionally observes a given holiday.',
                }),
              ),
              provinces: t.Optional(t.Array(Self)),
              sourceEn: t.String({
                example: 'What are the general holidays in Manitoba?',
                description: 'Name of reference page with public holidays for this region',
              }),
              sourceLink: t.String({
                format: 'uri',
                pattern: 'https+',
                example:
                  'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
                description: 'URL to public holidays reference for this region',
              }),
            },
            { title: 'Province', description: 'A Canadian province or territory ' },
          ),
        ),
      ),
    },
    {
      title: 'Holiday',
      description:
        'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
    },
  ),
)

export const ProvinceSchema = t.Object(
  {
    id: t.UnionEnum(
      ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'],
      { example: 'MB', description: 'Canadian province abbreviations', default: undefined },
    ),
    nameEn: t.String({ example: 'Manitoba', description: 'English name' }),
    nameFr: t.String({ example: 'Manitoba', description: 'French name' }),
    nextHoliday: t.Optional(HolidaySchema),
    optional: t.Optional(
      t.Literal(1, { description: 'Whether this province optionally observes a given holiday.' }),
    ),
    provinces: t.Optional(t.Array(HolidaySchema)),
    sourceEn: t.String({
      example: 'What are the general holidays in Manitoba?',
      description: 'Name of reference page with public holidays for this region',
    }),
    sourceLink: t.String({
      format: 'uri',
      pattern: 'https+',
      example:
        'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
      description: 'URL to public holidays reference for this region',
    }),
  },
  { title: 'Province', description: 'A Canadian province or territory ' },
)
