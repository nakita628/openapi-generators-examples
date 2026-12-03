import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('An error message'),
        v.metadata({ examples: ['Error: No holiday with id “100”'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
        v.description('An HTTP status code'),
        v.metadata({ examples: [404] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A UTC ISO timestamp'),
        v.metadata({ examples: ['2020-04-27T05:41:10.710Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

type HolidayType = {
  date: string
  federal: 1 | 0
  id: number
  nameEn: string
  nameFr: string
  observedDate: string
  optional?: 1 | undefined
  provinces?: v.InferOutput<typeof ProvinceSchema>[] | undefined
}

export const HolidaySchema: v.GenericSchema<HolidayType> = v.pipe(
  v.pipe(
    v.object({
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('ISO date: the literal date of the holiday'),
        v.metadata({ examples: ['2020-12-26'] }),
      ),
      federal: v.pipe(
        v.union([v.literal(1), v.literal(0)]),
        v.description('Whether this holiday is observed by federally-regulated industries.'),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32)),
        v.description('Primary key for a holiday'),
        v.metadata({ examples: [2] }),
      ),
      nameEn: v.pipe(
        v.string(),
        v.description('English name'),
        v.metadata({ examples: ['Louis Riel Day'] }),
      ),
      nameFr: v.pipe(
        v.string(),
        v.description('French name'),
        v.metadata({ examples: ['Journée Louis Riel'] }),
      ),
      observedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('ISO date: when this holiday is observed'),
        v.metadata({ examples: ['2020-12-28'] }),
      ),
      optional: v.optional(
        v.pipe(
          v.literal(1),
          v.description(
            'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
          ),
        ),
      ),
      provinces: v.optional(v.array(v.lazy(() => ProvinceSchema))),
    }),
    v.description(
      'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
    ),
  ),
  v.metadata({ ref: 'Holiday' }),
)

export type Holiday = v.InferOutput<typeof HolidaySchema>

type ProvinceType = {
  id: 'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'
  nameEn: string
  nameFr: string
  nextHoliday?: v.InferOutput<typeof HolidaySchema> | undefined
  optional?: 1 | undefined
  provinces?: v.InferOutput<typeof HolidaySchema>[] | undefined
  sourceEn: string
  sourceLink: string
}

export const ProvinceSchema: v.GenericSchema<ProvinceType> = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.picklist(['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT']),
        v.description('Canadian province abbreviations'),
        v.metadata({ examples: ['MB'] }),
      ),
      nameEn: v.pipe(
        v.string(),
        v.description('English name'),
        v.metadata({ examples: ['Manitoba'] }),
      ),
      nameFr: v.pipe(
        v.string(),
        v.description('French name'),
        v.metadata({ examples: ['Manitoba'] }),
      ),
      nextHoliday: v.optional(v.lazy(() => HolidaySchema)),
      optional: v.optional(
        v.pipe(
          v.literal(1),
          v.description('Whether this province optionally observes a given holiday.'),
        ),
      ),
      provinces: v.optional(v.array(v.lazy(() => HolidaySchema))),
      sourceEn: v.pipe(
        v.string(),
        v.description('Name of reference page with public holidays for this region'),
        v.metadata({ examples: ['What are the general holidays in Manitoba?'] }),
      ),
      sourceLink: v.pipe(
        v.pipe(v.string(), v.url(), v.regex(/https+/)),
        v.description('URL to public holidays reference for this region'),
        v.metadata({
          examples: [
            'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
          ],
        }),
      ),
    }),
    v.description('A Canadian province or territory '),
  ),
  v.metadata({ ref: 'Province' }),
)

export type Province = v.InferOutput<typeof ProvinceSchema>
