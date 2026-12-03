import { defineHandler } from 'hono/factory'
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

export type CountryRead = z.infer<typeof CountryReadSchema>

export const DailyReportReadSchema = z.object({}).meta({ description: '' })

export type DailyReportRead = z.infer<typeof DailyReportReadSchema>

export const getCountryHandler = defineHandler({
  query: z.object({
    name: z.string(),
    format: z.enum(['json', 'xml']).default('json').exactOptional(),
  }),
  response: z.array(
    z.object({
      confirmed: z.int().exactOptional(),
      country: z.string().exactOptional(),
      critical: z.int().exactOptional(),
      deaths: z.int().exactOptional(),
      lastChange: z.iso.datetime({ offset: true }).exactOptional(),
      lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      recovered: z.int().exactOptional(),
    }),
  ),
})

export const getCountryAllHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }),
  response: z.array(
    z.object({
      confirmed: z.int().exactOptional(),
      country: z.string().exactOptional(),
      critical: z.int().exactOptional(),
      deaths: z.int().exactOptional(),
      lastChange: z.iso.datetime({ offset: true }).exactOptional(),
      lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      recovered: z.int().exactOptional(),
    }),
  ),
})

export const getCountryCodeHandler = defineHandler({
  query: z.object({
    code: z.string(),
    format: z.enum(['json', 'xml']).default('json').exactOptional(),
  }),
  response: z.array(
    z.object({
      confirmed: z.int().exactOptional(),
      country: z.string().exactOptional(),
      critical: z.int().exactOptional(),
      deaths: z.int().exactOptional(),
      lastChange: z.iso.datetime({ offset: true }).exactOptional(),
      lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      recovered: z.int().exactOptional(),
    }),
  ),
})

export const getHelpCountriesHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }),
  response: z.array(
    z.object({
      'alpha-2-code': z.string().exactOptional(),
      'alpha-3-code': z.string().exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      name: z.string().exactOptional(),
    }),
  ),
})

export const getReportCountryAllHandler = defineHandler({
  query: z.object({
    date: z.string(),
    'date-format': z
      .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
      .default('YYYY-MM-DD')
      .exactOptional(),
    format: z.enum(['json', 'xml']).default('json').exactOptional(),
  }),
  response: z.array(
    z.object({
      country: z.string().exactOptional(),
      date: z.string().exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      province: z
        .array(
          z.object({
            active: z.int().exactOptional(),
            confirmed: z.int().exactOptional(),
            deaths: z.int().exactOptional(),
            recovered: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  ),
})

export const getReportCountryCodeHandler = defineHandler({
  query: z.object({
    code: z.string(),
    date: z.string(),
    'date-format': z
      .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
      .default('YYYY-MM-DD')
      .exactOptional(),
    format: z.enum(['json', 'xml']).default('json').exactOptional(),
  }),
  response: z.array(
    z.object({
      country: z.string().exactOptional(),
      date: z.string().exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      province: z
        .array(
          z.object({
            active: z.int().exactOptional(),
            confirmed: z.int().exactOptional(),
            deaths: z.int().exactOptional(),
            recovered: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  ),
})

export const getReportCountryNameHandler = defineHandler({
  query: z.object({
    name: z.string(),
    date: z.string(),
    'date-format': z
      .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
      .default('YYYY-MM-DD')
      .exactOptional(),
    format: z.enum(['json', 'xml']).default('json').exactOptional(),
  }),
  response: z.array(
    z.object({
      country: z.string().exactOptional(),
      date: z.string().exactOptional(),
      latitude: z.float32().exactOptional(),
      longitude: z.float32().exactOptional(),
      province: z
        .array(
          z.object({
            active: z.int().exactOptional(),
            confirmed: z.int().exactOptional(),
            deaths: z.int().exactOptional(),
            recovered: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  ),
})

export const getReportTotalsHandler = defineHandler({
  query: z.object({
    date: z.string().exactOptional(),
    'date-format': z
      .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
      .default('YYYY-MM-DD')
      .exactOptional(),
    format: z.enum(['json', 'xml']).default('json').exactOptional(),
  }),
  response: z.array(
    z.object({
      active: z.int().exactOptional(),
      confirmed: z.int().exactOptional(),
      critical: z.int().exactOptional(),
      date: z.string().exactOptional(),
      deaths: z.int().exactOptional(),
      recovered: z.int().exactOptional(),
    }),
  ),
})

export const getTotalsHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }),
  response: z.array(
    z.object({
      confirmed: z.int().exactOptional(),
      critical: z.int().exactOptional(),
      deaths: z.int().exactOptional(),
      lastChange: z.iso.datetime({ offset: true }).exactOptional(),
      lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
      recovered: z.int().exactOptional(),
    }),
  ),
})
