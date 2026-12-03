import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({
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

export type Province = z.infer<typeof ProvinceSchema>

export const getApiV1Handler = defineHandler({
  response: z.object({
    _links: z
      .object({
        holidays: z
          .object({
            href: z
              .string()
              .meta({
                description: 'Domain to get all holidays',
                examples: ['https://canada-holidays.ca/api/v1/holidays'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        provinces: z
          .object({
            href: z
              .string()
              .meta({
                description: 'Domain to get all provinces',
                examples: ['https://canada-holidays.ca/api/v1/provinces'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .meta({
                description: 'Root domain',
                examples: ['https://canada-holidays.ca/api/v1/'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        spec: z
          .object({
            href: z
              .string()
              .meta({ examples: ['https://canada-holidays.ca/api/v1/spec'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A welcome message', examples: ['Hello / Bonjour!'] })
      .exactOptional(),
  }),
})

export const getApiV1HolidaysHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2016).max(2029),
      )
      .default(2023)
      .exactOptional(),
    federal: z.enum(['1', '0', 'true', 'false']).exactOptional(),
    optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
  }),
  response: z.object({ holidays: z.array(HolidaySchema).exactOptional() }),
})

export const getApiV1HolidaysHolidayIdHandler = defineHandler({
  param: z.object({
    holidayId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(32),
      )
      .meta({ examples: [2] }),
  }),
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2016).max(2029),
      )
      .default(2023)
      .exactOptional(),
    optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
  }),
  response: z.object({ holiday: HolidaySchema.exactOptional() }),
})

export const getApiV1ProvincesHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2016).max(2029),
      )
      .default(2023)
      .exactOptional(),
    optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
  }),
  response: z.object({ provinces: z.array(ProvinceSchema).exactOptional() }),
})

export const getApiV1ProvincesProvinceIdHandler = defineHandler({
  param: z.object({
    provinceId: z
      .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
      .meta({ examples: ['MB'] }),
  }),
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2016).max(2029),
      )
      .default(2023)
      .exactOptional(),
    optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
  }),
  response: z.object({ province: ProvinceSchema.exactOptional() }),
})

export const getApiV1SpecHandler = defineHandler({})
