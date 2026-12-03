import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getCountryHandler = defineHandler({ param: v.object({ country: v.string() }) })

export const getCountryRegionHandler = defineHandler({
  param: v.object({ country: v.string(), region: v.string() }),
})

export const getCountryRegionDistrictHandler = defineHandler({
  param: v.object({ country: v.string(), region: v.string(), district: v.string() }),
})

export const getCountryRegionDistrictWardHandler = defineHandler({
  param: v.object({
    country: v.string(),
    region: v.string(),
    district: v.string(),
    ward: v.string(),
  }),
})

export const getCountryRegionDistrictWardStreetHandler = defineHandler({
  param: v.object({
    country: v.string(),
    region: v.string(),
    district: v.string(),
    ward: v.string(),
    street: v.string(),
  }),
})
