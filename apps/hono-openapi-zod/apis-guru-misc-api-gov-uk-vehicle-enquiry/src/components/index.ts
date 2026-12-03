import * as z from 'zod'

export const ErrorsSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'DVLA reference code', examples: ['105'] })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description: 'A meaningful description of the error which has occurred',
        examples: ['Invalid format for field - vehicle registration number'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['400'] })
      .exactOptional(),
    title: z.string().meta({ description: 'Error title', examples: ['Invalid vrn number'] }),
  })
  .meta({ ref: 'Errors' })

export type Errors = z.infer<typeof ErrorsSchema>

export const ErrorResponseSchema = z
  .object({ errors: z.array(ErrorsSchema).exactOptional() })
  .meta({ description: 'Error Response' })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const VehicleSchema = z
  .object({
    artEndDate: z.iso
      .date()
      .meta({
        description: 'Additional Rate of Tax End Date, format: YYYY-MM-DD',
        examples: ['2007-12-25'],
      })
      .exactOptional(),
    co2Emissions: z
      .int32()
      .meta({ description: 'Carbon Dioxide emissions in grams per kilometre', examples: [0] })
      .exactOptional(),
    colour: z
      .string()
      .meta({ description: 'Vehicle colour', examples: ['Blue'] })
      .exactOptional(),
    dateOfLastV5CIssued: z.iso
      .date()
      .meta({ description: 'Date of last V5C issued', examples: ['2016-12-25'] })
      .exactOptional(),
    engineCapacity: z
      .int32()
      .meta({ description: 'Engine capacity in cubic centimetres', examples: [1796] })
      .exactOptional(),
    euroStatus: z
      .string()
      .meta({
        description: 'Euro Status (Dealer / Customer Provided (new vehicles))',
        examples: ['Euro 5'],
      })
      .exactOptional(),
    fuelType: z
      .string()
      .meta({ description: 'Fuel type (Method of Propulsion)', examples: ['PETROL'] })
      .exactOptional(),
    make: z
      .string()
      .meta({ description: 'Vehicle make', examples: ['ROVER'] })
      .exactOptional(),
    markedForExport: z
      .boolean()
      .meta({ description: 'True only if vehicle has been export marked', examples: [true] })
      .exactOptional(),
    monthOfFirstDvlaRegistration: z.iso
      .date()
      .meta({ description: 'Month of First DVLA Registration', examples: ['2011-11'] })
      .exactOptional(),
    monthOfFirstRegistration: z.iso
      .date()
      .meta({ description: 'Month of First Registration', examples: ['2012-12'] })
      .exactOptional(),
    motExpiryDate: z.iso
      .date()
      .meta({ description: 'Mot Expiry Date', examples: ['2008-12-25'] })
      .exactOptional(),
    motStatus: z
      .enum(['No details held by DVLA', 'No results returned', 'Not valid', 'Valid'])
      .meta({ description: 'MOT Status of the vehicle', examples: ['No details held by DVLA'] })
      .exactOptional(),
    realDrivingEmissions: z
      .string()
      .meta({ description: 'Real Driving Emissions value', examples: ['1'] })
      .exactOptional(),
    registrationNumber: z
      .string()
      .meta({ description: 'Registration number of the vehicle', examples: ['WN67DSO'] }),
    revenueWeight: z
      .int32()
      .meta({ description: 'Revenue weight in kilograms', examples: [1640] })
      .exactOptional(),
    taxDueDate: z.iso
      .date()
      .meta({
        description:
          'Date of tax liablity, Used in calculating licence information presented to user',
        examples: ['2017-12-25'],
      })
      .exactOptional(),
    taxStatus: z
      .enum(['Not Taxed for on Road Use', 'SORN', 'Taxed', 'Untaxed'])
      .meta({ description: 'Tax status of the vehicle', examples: ['Untaxed'] })
      .exactOptional(),
    typeApproval: z
      .string()
      .meta({ description: 'Vehicle Type Approval Category', examples: ['N1'] })
      .exactOptional(),
    wheelplan: z
      .string()
      .meta({ description: 'Vehicle wheel plan', examples: ['NON STANDARD'] })
      .exactOptional(),
    yearOfManufacture: z
      .int32()
      .meta({ description: 'Year of Manufacture', examples: [2004] })
      .exactOptional(),
  })
  .meta({ ref: 'Vehicle' })

export type Vehicle = z.infer<typeof VehicleSchema>

export const VehicleRequestSchema = z
  .object({ registrationNumber: z.string().exactOptional() })
  .meta({ ref: 'VehicleRequest' })

export type VehicleRequest = z.infer<typeof VehicleRequestSchema>
