import * as v from 'valibot'

export const ErrorsSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(v.string(), v.description('DVLA reference code'), v.metadata({ examples: ['105'] })),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description('A meaningful description of the error which has occurred'),
        v.metadata({ examples: ['Invalid format for field - vehicle registration number'] }),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['400'] }))),
    title: v.pipe(
      v.string(),
      v.description('Error title'),
      v.metadata({ examples: ['Invalid vrn number'] }),
    ),
  }),
  v.metadata({ ref: 'Errors' }),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const ErrorResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({ errors: v.array(ErrorsSchema) })), v.description('Error Response')),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const VehicleSchema = v.pipe(
  v.object({
    artEndDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Additional Rate of Tax End Date, format: YYYY-MM-DD'),
        v.metadata({ examples: ['2007-12-25'] }),
      ),
    ),
    co2Emissions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Carbon Dioxide emissions in grams per kilometre'),
        v.metadata({ examples: [0] }),
      ),
    ),
    colour: v.optional(
      v.pipe(v.string(), v.description('Vehicle colour'), v.metadata({ examples: ['Blue'] })),
    ),
    dateOfLastV5CIssued: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date of last V5C issued'),
        v.metadata({ examples: ['2016-12-25'] }),
      ),
    ),
    engineCapacity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Engine capacity in cubic centimetres'),
        v.metadata({ examples: [1796] }),
      ),
    ),
    euroStatus: v.optional(
      v.pipe(
        v.string(),
        v.description('Euro Status (Dealer / Customer Provided (new vehicles))'),
        v.metadata({ examples: ['Euro 5'] }),
      ),
    ),
    fuelType: v.optional(
      v.pipe(
        v.string(),
        v.description('Fuel type (Method of Propulsion)'),
        v.metadata({ examples: ['PETROL'] }),
      ),
    ),
    make: v.optional(
      v.pipe(v.string(), v.description('Vehicle make'), v.metadata({ examples: ['ROVER'] })),
    ),
    markedForExport: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True only if vehicle has been export marked'),
        v.metadata({ examples: [true] }),
      ),
    ),
    monthOfFirstDvlaRegistration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Month of First DVLA Registration'),
        v.metadata({ examples: ['2011-11'] }),
      ),
    ),
    monthOfFirstRegistration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Month of First Registration'),
        v.metadata({ examples: ['2012-12'] }),
      ),
    ),
    motExpiryDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Mot Expiry Date'),
        v.metadata({ examples: ['2008-12-25'] }),
      ),
    ),
    motStatus: v.optional(
      v.pipe(
        v.picklist(['No details held by DVLA', 'No results returned', 'Not valid', 'Valid']),
        v.description('MOT Status of the vehicle'),
        v.metadata({ examples: ['No details held by DVLA'] }),
      ),
    ),
    realDrivingEmissions: v.optional(
      v.pipe(
        v.string(),
        v.description('Real Driving Emissions value'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    registrationNumber: v.pipe(
      v.string(),
      v.description('Registration number of the vehicle'),
      v.metadata({ examples: ['WN67DSO'] }),
    ),
    revenueWeight: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Revenue weight in kilograms'),
        v.metadata({ examples: [1640] }),
      ),
    ),
    taxDueDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'Date of tax liablity, Used in calculating licence information presented to user',
        ),
        v.metadata({ examples: ['2017-12-25'] }),
      ),
    ),
    taxStatus: v.optional(
      v.pipe(
        v.picklist(['Not Taxed for on Road Use', 'SORN', 'Taxed', 'Untaxed']),
        v.description('Tax status of the vehicle'),
        v.metadata({ examples: ['Untaxed'] }),
      ),
    ),
    typeApproval: v.optional(
      v.pipe(
        v.string(),
        v.description('Vehicle Type Approval Category'),
        v.metadata({ examples: ['N1'] }),
      ),
    ),
    wheelplan: v.optional(
      v.pipe(
        v.string(),
        v.description('Vehicle wheel plan'),
        v.metadata({ examples: ['NON STANDARD'] }),
      ),
    ),
    yearOfManufacture: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Year of Manufacture'),
        v.metadata({ examples: [2004] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Vehicle' }),
)

export type Vehicle = v.InferOutput<typeof VehicleSchema>

export const VehicleRequestSchema = v.pipe(
  v.partial(v.object({ registrationNumber: v.string() })),
  v.metadata({ ref: 'VehicleRequest' }),
)

export type VehicleRequest = v.InferOutput<typeof VehicleRequestSchema>
