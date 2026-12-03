import { type } from 'arktype'

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const OpeningTimeSchema = type('string[]')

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
})

export type TravelCenter = typeof TravelCenterSchema.infer

export const TravelCenterListSchema = type(TravelCenterSchema).array()

export type TravelCenterList = typeof TravelCenterListSchema.infer
