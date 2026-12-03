import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
})

export const getCountryRegionHandler = defineHandler({
  param: { '~standard': type({ country: 'string', region: 'string' })['~standard'] },
})

export const getCountryRegionDistrictHandler = defineHandler({
  param: {
    '~standard': type({ country: 'string', region: 'string', district: 'string' })['~standard'],
  },
})

export const getCountryRegionDistrictWardHandler = defineHandler({
  param: {
    '~standard': type({ country: 'string', region: 'string', district: 'string', ward: 'string' })[
      '~standard'
    ],
  },
})

export const getCountryRegionDistrictWardStreetHandler = defineHandler({
  param: {
    '~standard': type({
      country: 'string',
      region: 'string',
      district: 'string',
      ward: 'string',
      street: 'string',
    })['~standard'],
  },
})
