import * as z from 'zod'

export const CountryReadSchema = z
  .object({
    confirmed: z.int().exactOptional(),
    critical: z.int().exactOptional(),
    deaths: z.int().exactOptional(),
    lastChange: z.iso.datetime({ offset: true }).exactOptional(),
    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    latitude: z.number().exactOptional(),
    longitude: z.number().exactOptional(),
    name: z.string().exactOptional(),
    recovered: z.int().exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'Country-read' })

export type CountryRead = z.infer<typeof CountryReadSchema>

export const DailyReportReadSchema = z
  .object({})
  .meta({ description: '' })
  .meta({ ref: 'DailyReport-read' })

export type DailyReportRead = z.infer<typeof DailyReportReadSchema>
