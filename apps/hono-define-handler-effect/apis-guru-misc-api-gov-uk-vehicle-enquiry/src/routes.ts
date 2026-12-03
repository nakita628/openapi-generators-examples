import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'DVLA reference code', jsonSchemaExamples: ['105'] }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A meaningful description of the error which has occurred',
      jsonSchemaExamples: ['Invalid format for field - vehicle registration number'],
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['400'] })),
  title: Schema.String.annotate({
    description: 'Error title',
    jsonSchemaExamples: ['Invalid vrn number'],
  }),
})

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>

export const ErrorResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ErrorsSchema)),
}).annotate({ description: 'Error Response' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const VehicleSchema = Schema.Struct({
  artEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Additional Rate of Tax End Date, format: YYYY-MM-DD',
      jsonSchemaExamples: ['2007-12-25'],
    }),
  ),
  co2Emissions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Carbon Dioxide emissions in grams per kilometre',
      jsonSchemaExamples: [0],
    }),
  ),
  colour: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle colour', jsonSchemaExamples: ['Blue'] }),
  ),
  dateOfLastV5CIssued: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date of last V5C issued', jsonSchemaExamples: ['2016-12-25'] }),
  ),
  engineCapacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Engine capacity in cubic centimetres',
      jsonSchemaExamples: [1796],
    }),
  ),
  euroStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Euro Status (Dealer / Customer Provided (new vehicles))',
      jsonSchemaExamples: ['Euro 5'],
    }),
  ),
  fuelType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fuel type (Method of Propulsion)',
      jsonSchemaExamples: ['PETROL'],
    }),
  ),
  make: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vehicle make', jsonSchemaExamples: ['ROVER'] }),
  ),
  markedForExport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True only if vehicle has been export marked',
      jsonSchemaExamples: [true],
    }),
  ),
  monthOfFirstDvlaRegistration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Month of First DVLA Registration',
      jsonSchemaExamples: ['2011-11'],
    }),
  ),
  monthOfFirstRegistration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Month of First Registration', jsonSchemaExamples: ['2012-12'] }),
  ),
  motExpiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Mot Expiry Date', jsonSchemaExamples: ['2008-12-25'] }),
  ),
  motStatus: Schema.optionalKey(
    Schema.Literals([
      'No details held by DVLA',
      'No results returned',
      'Not valid',
      'Valid',
    ]).annotate({
      description: 'MOT Status of the vehicle',
      jsonSchemaExamples: ['No details held by DVLA'],
    }),
  ),
  realDrivingEmissions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Real Driving Emissions value',
      jsonSchemaExamples: ['1'],
    }),
  ),
  registrationNumber: Schema.String.annotate({
    description: 'Registration number of the vehicle',
    jsonSchemaExamples: ['WN67DSO'],
  }),
  revenueWeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Revenue weight in kilograms',
      jsonSchemaExamples: [1640],
    }),
  ),
  taxDueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Date of tax liablity, Used in calculating licence information presented to user',
      jsonSchemaExamples: ['2017-12-25'],
    }),
  ),
  taxStatus: Schema.optionalKey(
    Schema.Literals(['Not Taxed for on Road Use', 'SORN', 'Taxed', 'Untaxed']).annotate({
      description: 'Tax status of the vehicle',
      jsonSchemaExamples: ['Untaxed'],
    }),
  ),
  typeApproval: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Vehicle Type Approval Category',
      jsonSchemaExamples: ['N1'],
    }),
  ),
  wheelplan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Vehicle wheel plan',
      jsonSchemaExamples: ['NON STANDARD'],
    }),
  ),
  yearOfManufacture: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Year of Manufacture',
      jsonSchemaExamples: [2004],
    }),
  ),
})

export type Vehicle = Schema.Schema.Type<typeof VehicleSchema>

export const VehicleRequestSchema = Schema.Struct({
  registrationNumber: Schema.optionalKey(Schema.String),
})

export type VehicleRequest = Schema.Schema.Type<typeof VehicleRequestSchema>

export const postV1VehiclesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-key': Schema.String,
      'x-correlation-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VehicleRequestSchema),
  response: Schema.toStandardSchemaV1(VehicleSchema),
})
