import { t } from 'elysia'

export const ErrorsSchema = t.Object({
  code: t.Optional(t.String({ example: '105', description: 'DVLA reference code' })),
  detail: t.Optional(
    t.String({
      example: 'Invalid format for field - vehicle registration number',
      description: 'A meaningful description of the error which has occurred',
    }),
  ),
  status: t.Optional(t.String({ example: '400' })),
  title: t.String({ example: 'Invalid vrn number', description: 'Error title' }),
})

export const ErrorResponseSchema = t.Object(
  { errors: t.Optional(t.Array(ErrorsSchema)) },
  { description: 'Error Response' },
)

export const VehicleSchema = t.Object({
  artEndDate: t.Optional(
    t.Date({
      example: '2007-12-25',
      description: 'Additional Rate of Tax End Date, format: YYYY-MM-DD',
    }),
  ),
  co2Emissions: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Carbon Dioxide emissions in grams per kilometre',
    }),
  ),
  colour: t.Optional(t.String({ example: 'Blue', description: 'Vehicle colour' })),
  dateOfLastV5CIssued: t.Optional(
    t.Date({ example: '2016-12-25', description: 'Date of last V5C issued' }),
  ),
  engineCapacity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1796,
      description: 'Engine capacity in cubic centimetres',
    }),
  ),
  euroStatus: t.Optional(
    t.String({
      example: 'Euro 5',
      description: 'Euro Status (Dealer / Customer Provided (new vehicles))',
    }),
  ),
  fuelType: t.Optional(
    t.String({ example: 'PETROL', description: 'Fuel type (Method of Propulsion)' }),
  ),
  make: t.Optional(t.String({ example: 'ROVER', description: 'Vehicle make' })),
  markedForExport: t.Optional(
    t.Boolean({ example: true, description: 'True only if vehicle has been export marked' }),
  ),
  monthOfFirstDvlaRegistration: t.Optional(
    t.Date({ example: '2011-11', description: 'Month of First DVLA Registration' }),
  ),
  monthOfFirstRegistration: t.Optional(
    t.Date({ example: '2012-12', description: 'Month of First Registration' }),
  ),
  motExpiryDate: t.Optional(t.Date({ example: '2008-12-25', description: 'Mot Expiry Date' })),
  motStatus: t.Optional(
    t.UnionEnum(['No details held by DVLA', 'No results returned', 'Not valid', 'Valid'], {
      example: 'No details held by DVLA',
      description: 'MOT Status of the vehicle',
      default: undefined,
    }),
  ),
  realDrivingEmissions: t.Optional(
    t.String({ example: '1', description: 'Real Driving Emissions value' }),
  ),
  registrationNumber: t.String({
    example: 'WN67DSO',
    description: 'Registration number of the vehicle',
  }),
  revenueWeight: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1640,
      description: 'Revenue weight in kilograms',
    }),
  ),
  taxDueDate: t.Optional(
    t.Date({
      example: '2017-12-25',
      description:
        'Date of tax liablity, Used in calculating licence information presented to user',
    }),
  ),
  taxStatus: t.Optional(
    t.UnionEnum(['Not Taxed for on Road Use', 'SORN', 'Taxed', 'Untaxed'], {
      example: 'Untaxed',
      description: 'Tax status of the vehicle',
      default: undefined,
    }),
  ),
  typeApproval: t.Optional(
    t.String({ example: 'N1', description: 'Vehicle Type Approval Category' }),
  ),
  wheelplan: t.Optional(t.String({ example: 'NON STANDARD', description: 'Vehicle wheel plan' })),
  yearOfManufacture: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2004,
      description: 'Year of Manufacture',
    }),
  ),
})

export const VehicleRequestSchema = t.Object({ registrationNumber: t.Optional(t.String()) })
