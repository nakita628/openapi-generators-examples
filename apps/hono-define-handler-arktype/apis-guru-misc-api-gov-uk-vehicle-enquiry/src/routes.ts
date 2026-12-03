import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorsSchema = type({
  'code?': type('string').describe('DVLA reference code'),
  'detail?': type('string').describe('A meaningful description of the error which has occurred'),
  'status?': 'string',
  title: type('string').describe('Error title'),
})

export type Errors = typeof ErrorsSchema.infer

export const ErrorResponseSchema = type({ 'errors?': type(ErrorsSchema).array() }).describe(
  'Error Response',
)

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const VehicleSchema = type({
  'artEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Additional Rate of Tax End Date, format: YYYY-MM-DD'),
  'co2Emissions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Carbon Dioxide emissions in grams per kilometre',
  ),
  'colour?': type('string').describe('Vehicle colour'),
  'dateOfLastV5CIssued?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of last V5C issued'),
  'engineCapacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Engine capacity in cubic centimetres',
  ),
  'euroStatus?': type('string').describe('Euro Status (Dealer / Customer Provided (new vehicles))'),
  'fuelType?': type('string').describe('Fuel type (Method of Propulsion)'),
  'make?': type('string').describe('Vehicle make'),
  'markedForExport?': type('boolean').describe('True only if vehicle has been export marked'),
  'monthOfFirstDvlaRegistration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Month of First DVLA Registration'),
  'monthOfFirstRegistration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Month of First Registration'),
  'motExpiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Mot Expiry Date'),
  'motStatus?': type(
    "'No details held by DVLA' | 'No results returned' | 'Not valid' | 'Valid'",
  ).describe('MOT Status of the vehicle'),
  'realDrivingEmissions?': type('string').describe('Real Driving Emissions value'),
  registrationNumber: type('string').describe('Registration number of the vehicle'),
  'revenueWeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Revenue weight in kilograms',
  ),
  'taxDueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of tax liablity, Used in calculating licence information presented to user'),
  'taxStatus?': type("'Not Taxed for on Road Use' | 'SORN' | 'Taxed' | 'Untaxed'").describe(
    'Tax status of the vehicle',
  ),
  'typeApproval?': type('string').describe('Vehicle Type Approval Category'),
  'wheelplan?': type('string').describe('Vehicle wheel plan'),
  'yearOfManufacture?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Year of Manufacture'),
})

export type Vehicle = typeof VehicleSchema.infer

export const VehicleRequestSchema = type({ 'registrationNumber?': 'string' })

export type VehicleRequest = typeof VehicleRequestSchema.infer

export const postV1VehiclesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-key': 'string', 'x-correlation-id?': 'string' })['~standard'],
  },
  json: { '~standard': VehicleRequestSchema['~standard'] },
  response: { '~standard': VehicleSchema['~standard'] },
})
