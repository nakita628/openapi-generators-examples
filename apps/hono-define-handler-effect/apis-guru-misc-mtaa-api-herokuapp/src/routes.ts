import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
})

export const getCountryRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, region: Schema.String }),
  ),
})

export const getCountryRegionDistrictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, region: Schema.String, district: Schema.String }),
  ),
})

export const getCountryRegionDistrictWardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      region: Schema.String,
      district: Schema.String,
      ward: Schema.String,
    }),
  ),
})

export const getCountryRegionDistrictWardStreetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      region: Schema.String,
      district: Schema.String,
      ward: Schema.String,
      street: Schema.String,
    }),
  ),
})
