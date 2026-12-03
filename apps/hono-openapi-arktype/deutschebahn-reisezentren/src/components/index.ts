import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const OpeningTimeSchema = type('string[]').configure({ ref: 'OpeningTime' })

export type OpeningTime = typeof OpeningTimeSchema.infer

export const TravelCenterSchema = type({
  'address?': type('string').describe('Street address of travel center'),
  'city?': type('string').describe('City of travel center'),
  'id?': type('number.integer').describe('Identifying number'),
  'lat?': type('number').describe('Latitude of travel center location'),
  'lon?': type('number').describe('Longitude of travel center location'),
  'name?': type('string').describe('Name of travel center'),
  'openingTimes?': type({
    'fri?': OpeningTimeSchema,
    'mon?': OpeningTimeSchema,
    'sat?': OpeningTimeSchema,
    'sun?': OpeningTimeSchema,
    'thu?': OpeningTimeSchema,
    'tue?': OpeningTimeSchema,
    'wed?': OpeningTimeSchema,
  }).describe('Opening times of the travel center, ordered by week day'),
  'postCode?': type('string').describe('Post code of travel center'),
  'type?': type("'Reisezentrum' | 'Mobility Center'").describe('Type of travel center'),
}).configure({ ref: 'TravelCenter' })

export type TravelCenter = typeof TravelCenterSchema.infer

export const TravelCenterListSchema = type(TravelCenterSchema)
  .array()
  .configure({ ref: 'TravelCenterList' })

export type TravelCenterList = typeof TravelCenterListSchema.infer
