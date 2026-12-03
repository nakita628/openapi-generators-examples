import * as z from 'zod'

export const ErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'An error message', examples: ['Error: No holiday with id “100”'] })
      .exactOptional(),
    status: z
      .int()
      .min(100)
      .max(599)
      .meta({ description: 'An HTTP status code', examples: [404] })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A UTC ISO timestamp', examples: ['2020-04-27T05:41:10.710Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

type HolidayType = {
  date: string
  federal: 1 | 0
  id: number
  nameEn: string
  nameFr: string
  observedDate: string
  optional?: 1
  provinces?: z.infer<typeof ProvinceSchema>[]
}

export const HolidaySchema: z.ZodType<HolidayType> = z
  .object({
    date: z.iso
      .date()
      .meta({ description: 'ISO date: the literal date of the holiday', examples: ['2020-12-26'] }),
    federal: z
      .union([z.literal(1), z.literal(0)])
      .meta({ description: 'Whether this holiday is observed by federally-regulated industries.' }),
    id: z
      .int()
      .min(1)
      .max(32)
      .meta({ description: 'Primary key for a holiday', examples: [2] }),
    nameEn: z.string().meta({ description: 'English name', examples: ['Louis Riel Day'] }),
    nameFr: z.string().meta({ description: 'French name', examples: ['Journée Louis Riel'] }),
    observedDate: z.iso
      .date()
      .meta({ description: 'ISO date: when this holiday is observed', examples: ['2020-12-28'] }),
    optional: z
      .literal(1)
      .meta({
        description:
          'Whether this is a province-wide statutory holiday, or one that is optional for employers.',
      })
      .exactOptional(),
    provinces: z.array(z.lazy(() => ProvinceSchema)).exactOptional(),
  })
  .meta({
    description:
      'A Canadian holiday. Includes a name, the literal date of the holiday, the observed date of the holiday (ie, accommodating for weekends), and a list of regions that observe this holiday.',
  })
  .meta({ ref: 'Holiday' })

export type Holiday = z.infer<typeof HolidaySchema>

type ProvinceType = {
  id: 'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'
  nameEn: string
  nameFr: string
  nextHoliday?: z.infer<typeof HolidaySchema>
  optional?: 1
  provinces?: z.infer<typeof HolidaySchema>[]
  sourceEn: string
  sourceLink: string
}

export const ProvinceSchema: z.ZodType<ProvinceType> = z
  .object({
    id: z
      .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
      .meta({ description: 'Canadian province abbreviations', examples: ['MB'] }),
    nameEn: z.string().meta({ description: 'English name', examples: ['Manitoba'] }),
    nameFr: z.string().meta({ description: 'French name', examples: ['Manitoba'] }),
    nextHoliday: z.lazy(() => HolidaySchema).exactOptional(),
    optional: z
      .literal(1)
      .meta({ description: 'Whether this province optionally observes a given holiday.' })
      .exactOptional(),
    provinces: z.array(z.lazy(() => HolidaySchema)).exactOptional(),
    sourceEn: z
      .string()
      .meta({
        description: 'Name of reference page with public holidays for this region',
        examples: ['What are the general holidays in Manitoba?'],
      }),
    sourceLink: z
      .url()
      .regex(/https+/)
      .meta({
        description: 'URL to public holidays reference for this region',
        examples: [
          'https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html#q12',
        ],
      }),
  })
  .meta({ description: 'A Canadian province or territory ' })
  .meta({ ref: 'Province' })

export type Province = z.infer<typeof ProvinceSchema>
