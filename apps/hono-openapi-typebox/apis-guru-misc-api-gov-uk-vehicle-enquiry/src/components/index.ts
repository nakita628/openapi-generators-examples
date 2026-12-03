import { Type, type Static } from 'typebox'

export const ErrorsSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'DVLA reference code', examples: ['105'] })),
    detail: Type.Optional(
      Type.String({
        description: 'A meaningful description of the error which has occurred',
        examples: ['Invalid format for field - vehicle registration number'],
      }),
    ),
    status: Type.Optional(Type.String({ examples: ['400'] })),
    title: Type.String({ description: 'Error title', examples: ['Invalid vrn number'] }),
  },
  { ref: 'Errors' },
)

export type Errors = Static<typeof ErrorsSchema>

export const ErrorResponseSchema = Type.Object(
  { errors: Type.Optional(Type.Array(ErrorsSchema)) },
  { ref: 'ErrorResponse', description: 'Error Response' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const VehicleSchema = Type.Object(
  {
    artEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Additional Rate of Tax End Date, format: YYYY-MM-DD',
        examples: ['2007-12-25'],
      }),
    ),
    co2Emissions: Type.Optional(
      Type.Integer({
        description: 'Carbon Dioxide emissions in grams per kilometre',
        examples: [0],
      }),
    ),
    colour: Type.Optional(Type.String({ description: 'Vehicle colour', examples: ['Blue'] })),
    dateOfLastV5CIssued: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date of last V5C issued',
        examples: ['2016-12-25'],
      }),
    ),
    engineCapacity: Type.Optional(
      Type.Integer({ description: 'Engine capacity in cubic centimetres', examples: [1796] }),
    ),
    euroStatus: Type.Optional(
      Type.String({
        description: 'Euro Status (Dealer / Customer Provided (new vehicles))',
        examples: ['Euro 5'],
      }),
    ),
    fuelType: Type.Optional(
      Type.String({ description: 'Fuel type (Method of Propulsion)', examples: ['PETROL'] }),
    ),
    make: Type.Optional(Type.String({ description: 'Vehicle make', examples: ['ROVER'] })),
    markedForExport: Type.Optional(
      Type.Boolean({
        description: 'True only if vehicle has been export marked',
        examples: [true],
      }),
    ),
    monthOfFirstDvlaRegistration: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Month of First DVLA Registration',
        examples: ['2011-11'],
      }),
    ),
    monthOfFirstRegistration: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Month of First Registration',
        examples: ['2012-12'],
      }),
    ),
    motExpiryDate: Type.Optional(
      Type.String({ format: 'date', description: 'Mot Expiry Date', examples: ['2008-12-25'] }),
    ),
    motStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('No details held by DVLA'),
          Type.Literal('No results returned'),
          Type.Literal('Not valid'),
          Type.Literal('Valid'),
        ],
        { description: 'MOT Status of the vehicle', examples: ['No details held by DVLA'] },
      ),
    ),
    realDrivingEmissions: Type.Optional(
      Type.String({ description: 'Real Driving Emissions value', examples: ['1'] }),
    ),
    registrationNumber: Type.String({
      description: 'Registration number of the vehicle',
      examples: ['WN67DSO'],
    }),
    revenueWeight: Type.Optional(
      Type.Integer({ description: 'Revenue weight in kilograms', examples: [1640] }),
    ),
    taxDueDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Date of tax liablity, Used in calculating licence information presented to user',
        examples: ['2017-12-25'],
      }),
    ),
    taxStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('Not Taxed for on Road Use'),
          Type.Literal('SORN'),
          Type.Literal('Taxed'),
          Type.Literal('Untaxed'),
        ],
        { description: 'Tax status of the vehicle', examples: ['Untaxed'] },
      ),
    ),
    typeApproval: Type.Optional(
      Type.String({ description: 'Vehicle Type Approval Category', examples: ['N1'] }),
    ),
    wheelplan: Type.Optional(
      Type.String({ description: 'Vehicle wheel plan', examples: ['NON STANDARD'] }),
    ),
    yearOfManufacture: Type.Optional(
      Type.Integer({ description: 'Year of Manufacture', examples: [2004] }),
    ),
  },
  { ref: 'Vehicle' },
)

export type Vehicle = Static<typeof VehicleSchema>

export const VehicleRequestSchema = Type.Object(
  { registrationNumber: Type.Optional(Type.String()) },
  { ref: 'VehicleRequest' },
)

export type VehicleRequest = Static<typeof VehicleRequestSchema>
