import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getCountryHandler = defineHandler({ param: z.object({ country: z.string() }) })

export const getCountryRegionHandler = defineHandler({
  param: z.object({ country: z.string(), region: z.string() }),
})

export const getCountryRegionDistrictHandler = defineHandler({
  param: z.object({ country: z.string(), region: z.string(), district: z.string() }),
})

export const getCountryRegionDistrictWardHandler = defineHandler({
  param: z.object({
    country: z.string(),
    region: z.string(),
    district: z.string(),
    ward: z.string(),
  }),
})

export const getCountryRegionDistrictWardStreetHandler = defineHandler({
  param: z.object({
    country: z.string(),
    region: z.string(),
    district: z.string(),
    ward: z.string(),
    street: z.string(),
  }),
})
