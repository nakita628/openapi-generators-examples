import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AcademicCertificateSchemaSchema = Type.Object(
  {
    CertificateData: Type.Object({
      Examination: Type.Object({
        month: Type.String({ minLength: 1, examples: ['MARCH'] }),
        name: Type.String({ minLength: 1, examples: ['SENION SCHOOL CERTIFICATE EXAMINATION'] }),
        year: Type.String({ minLength: 1, examples: [2019] }),
      }),
      Performance: Type.Object({
        Subjects: Type.Array(
          Type.Object({
            code: Type.String({ minLength: 1, examples: [30] }),
            gp: Type.String({ examples: [''] }),
            gpMax: Type.String({ examples: [''] }),
            grade: Type.String({ minLength: 1, examples: ['A2'] }),
            marksMax: Type.Integer({ examples: [''] }),
            marksMaxPractical: Type.Integer({ examples: [''] }),
            marksMaxTheory: Type.Integer({ examples: [''] }),
            marksPractical: Type.Integer({ examples: [17] }),
            marksTheory: Type.Integer({ examples: [70] }),
            marksTotal: Type.Integer({ examples: [87] }),
            name: Type.String({ minLength: 1, examples: ['ECONOMICS'] }),
          }),
        ),
        cgpa: Type.String({ examples: [''] }),
        cgpaMax: Type.String({ examples: [''] }),
        grade: Type.String({ examples: [''] }),
        marksMax: Type.String({ examples: [''] }),
        marksTotal: Type.String({ examples: [''] }),
        percentage: Type.String({ examples: [''] }),
        result: Type.String({ minLength: 1, examples: ['PASS'] }),
        resultDate: Type.String({ minLength: 1, examples: ['02-05-2019'] }),
        updateDate: Type.String({ examples: [''] }),
      }),
      School: Type.Object({
        code: Type.String({ minLength: 1, examples: [20020] }),
        name: Type.String({ minLength: 1, examples: ['DELHI PUBLIC SCHOOL GURGAON'] }),
      }),
    }),
    IssuedBy: Type.Object({
      Organization: Type.Object({
        Address: Type.Object({
          country: Type.String({ minLength: 1, examples: ['IN'] }),
          district: Type.String({ examples: [''] }),
          house: Type.String({ examples: [''] }),
          landmark: Type.String({ examples: [''] }),
          line1: Type.String({ examples: [''] }),
          line2: Type.String({ examples: [''] }),
          locality: Type.String({ examples: [''] }),
          pin: Type.String({ examples: [''] }),
          state: Type.String({ examples: [''] }),
          type: Type.String({ examples: [''] }),
          vtc: Type.String({ examples: [''] }),
        }),
        code: Type.String({ examples: [''] }),
        name: Type.String({ minLength: 1, examples: ['Central Board of Secondary Education'] }),
        tin: Type.String({ examples: [''] }),
        type: Type.String({ minLength: 1, examples: ['CG'] }),
        uid: Type.String({ examples: [''] }),
      }),
    }),
    IssuedTo: Type.Object({
      Person: Type.Object({
        Address: Type.Object({
          country: Type.String({ minLength: 1, examples: ['IN'] }),
          district: Type.String({ examples: [''] }),
          house: Type.String({ examples: [''] }),
          landmark: Type.String({ examples: [null] }),
          line1: Type.String({ examples: [''] }),
          line2: Type.String({ examples: [''] }),
          locality: Type.String({ examples: [''] }),
          pin: Type.String({ examples: [''] }),
          state: Type.String({ examples: [''] }),
          type: Type.String({ minLength: 1, examples: ['permanent'] }),
          vtc: Type.String({ examples: [''] }),
        }),
        Photo: Type.Object({ format: Type.String() }),
        category: Type.String({ minLength: 1, examples: ['SC'] }),
        disabilityStatus: Type.String({ examples: [''] }),
        dob: Type.String({ minLength: 1, examples: ['01-10-1988'] }),
        email: Type.String({ examples: [''] }),
        gender: Type.String({ examples: [''] }),
        maritalStatus: Type.String({ examples: [''] }),
        motherName: Type.String({ minLength: 1, examples: ['SUNITA DEVI'] }),
        name: Type.String({ minLength: 1, examples: ['ANAND KUMAR'] }),
        phone: Type.String({ examples: [''] }),
        religion: Type.String({ examples: [''] }),
        swd: Type.String({ minLength: 1, examples: ['PRAMOD KUMAR'] }),
        swdIndicator: Type.String({ minLength: 1, examples: ['S'] }),
        title: Type.String({ examples: [''] }),
        uid: Type.String({ examples: [''] }),
      }),
    }),
    issueDate: Type.String({ examples: [' '] }),
    issuedAt: Type.String({ examples: [''] }),
    language: Type.String({ minLength: 1, examples: [99] }),
    name: Type.String({ minLength: 1, examples: ['Secondary School Certificate'] }),
    number: Type.Integer({ examples: [1100044] }),
    status: Type.String({ minLength: 1, examples: ['A'] }),
    type: Type.String({ examples: ['SSCER'] }),
    validFromDate: Type.String({ examples: [' '] }),
  },
  { ref: 'AcademicCertificateSchema' },
)

export type AcademicCertificateSchema = Static<typeof AcademicCertificateSchemaSchema>

export const ConsentArtifactSchemaSchema = Type.Object(
  {
    consent: Type.Object({
      consentId: Type.String({
        format: 'uuid',
        minLength: 1,
        description: 'A unique consent id in UUID format.',
        examples: ['ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba'],
      }),
      data: Type.Object({ id: Type.String({ minLength: 1 }) }),
      dataConsumer: Type.Object({ id: Type.String({ minLength: 1 }) }),
      dataProvider: Type.Object({ id: Type.String({ minLength: 1 }) }),
      permission: Type.Object({
        access: Type.String({ minLength: 1 }),
        dateRange: Type.Object({
          from: Type.String({
            format: 'date-time',
            minLength: 1,
            description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
          }),
          to: Type.String({
            format: 'date-time',
            minLength: 1,
            description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
          }),
        }),
        frequency: Type.Object({
          repeats: Type.Number(),
          unit: Type.String({ minLength: 1 }),
          value: Type.Number(),
        }),
      }),
      purpose: Type.Object({ description: Type.String({ minLength: 1 }) }),
      timestamp: Type.String({
        format: 'date-time',
        minLength: 1,
        description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
      }),
      user: Type.Object({
        email: Type.String({ minLength: 1 }),
        idNumber: Type.String({ minLength: 1 }),
        idType: Type.String({ minLength: 1 }),
        mobile: Type.String({ minLength: 1 }),
      }),
    }),
    signature: Type.Object({ signature: Type.String() }),
  },
  { ref: 'ConsentArtifactSchema' },
)

export type ConsentArtifactSchema = Static<typeof ConsentArtifactSchemaSchema>

export const DrivingLicenseSchemaSchema = Type.Object(
  {
    CertificateData: Type.Object({
      DrivingLicense: Type.Optional(
        Type.Object({
          abbreviation: Type.String({ examples: ['MCWG'] }),
          code: Type.String({ minLength: 1, examples: ['NT'] }),
          description: Type.String({ examples: ['Motor Cycle with Gear(Non Transport)'] }),
          endorseDate: Type.String({ examples: ['01-01-1990'] }),
          issueDate: Type.String(),
        }),
      ),
    }),
    IssuedBy: Type.Object({
      Organization: Type.Object({
        Address: Type.Object({
          country: Type.String({ minLength: 1, examples: ['IN'] }),
          district: Type.String({ examples: [''] }),
          house: Type.String({ examples: [''] }),
          landmark: Type.String({ examples: [''] }),
          line1: Type.String({ examples: [''] }),
          line2: Type.String({ examples: [''] }),
          locality: Type.String({ examples: [''] }),
          pin: Type.String({ examples: [''] }),
          state: Type.String({ examples: [''] }),
          type: Type.String({ examples: ['present'] }),
          vtc: Type.String({ examples: [''] }),
        }),
        code: Type.String({ examples: [''] }),
        name: Type.String({ minLength: 1, examples: [''] }),
        tin: Type.String({ examples: [''] }),
        type: Type.String({ minLength: 1, examples: ['CG'] }),
        uid: Type.String({ examples: [''] }),
      }),
    }),
    IssuedTo: Type.Object({
      Person: Type.Object({
        Address: Type.Object({
          country: Type.String({ minLength: 1, examples: ['IN'] }),
          district: Type.String({ examples: [''] }),
          house: Type.String({ examples: [''] }),
          landmark: Type.String({ examples: [null] }),
          line1: Type.String({ examples: [''] }),
          line2: Type.String({ examples: [''] }),
          locality: Type.String({ examples: [''] }),
          pin: Type.String({ examples: [''] }),
          state: Type.String({ examples: [''] }),
          type: Type.String({ minLength: 1, examples: ['permanent'] }),
          vtc: Type.String({ examples: [''] }),
        }),
        Photo: Type.Object({ format: Type.String() }),
        dob: Type.String({ minLength: 1, examples: ['01-10-1988'] }),
        email: Type.String({ examples: [''] }),
        gender: Type.String({ examples: ['M'] }),
        maritalStatus: Type.String({ examples: [''] }),
        name: Type.String({ minLength: 1, examples: ['ANAND KUMAR'] }),
        phone: Type.String({ examples: [''] }),
        religion: Type.String({ examples: [''] }),
        swd: Type.String({ minLength: 1, examples: ['PRAMOD KUMAR'] }),
        swdIndicator: Type.String({ minLength: 1, examples: ['S'] }),
        title: Type.String({ examples: [''] }),
        uid: Type.String({ examples: [''] }),
        motherName: Type.Unknown(),
        disabilityStatus: Type.Unknown(),
        category: Type.Unknown(),
      }),
    }),
    expiryDate: Type.Optional(Type.String({ examples: ['31-12-2010'] })),
    issueDate: Type.String({ examples: ['01-01-1990'] }),
    issuedAt: Type.String({ examples: ['New Delhi'] }),
    language: Type.String({ minLength: 1, examples: [99] }),
    name: Type.String({ minLength: 1, examples: ['Driving License'] }),
    number: Type.Integer({ examples: ['DL012345678'] }),
    prevNumber: Type.Optional(Type.Integer({ examples: [1234] })),
    status: Type.String({ minLength: 1, examples: ['A'] }),
    type: Type.String({ examples: ['DRVLC'] }),
    validFromDate: Type.String({ examples: ['01-01-1990'] }),
  },
  { ref: 'DrivingLicenseSchema' },
)

export type DrivingLicenseSchema = Static<typeof DrivingLicenseSchemaSchema>

export const VehicleRegistrationSchemaSchema = Type.Object(
  {
    CertificateData: Type.Object({
      VehicleRegistration: Type.Optional(
        Type.Object({
          Insurance: Type.Optional(
            Type.Object({
              companyName: Type.Optional(Type.String({ examples: [''] })),
              policyNo: Type.Optional(Type.String({ minLength: 1 })),
              validTill: Type.Optional(Type.String({ examples: [''] })),
            }),
          ),
          Vehicle: Type.Optional(
            Type.Object({
              chasisNo: Type.Optional(Type.String({ minLength: 1 })),
              class: Type.Optional(Type.Object({})),
              color: Type.Optional(Type.String({ examples: [''] })),
              cubicCapacity: Type.Optional(Type.Object({})),
              cylinder: Type.Optional(Type.Object({})),
              engineNo: Type.Optional(Type.String({ examples: [''] })),
              fitTill: Type.Optional(Type.Object({})),
              fuelDesc: Type.Optional(Type.Object({})),
              make: Type.Optional(Type.Object({})),
              mfgDate: Type.Optional(Type.Object({})),
              model: Type.Optional(Type.String({ minLength: 1 })),
              seatCapacity: Type.Optional(Type.String({ minLength: 1 })),
              sleeperCapacity: Type.Optional(Type.String({ minLength: 1 })),
              standingCapacity: Type.Optional(Type.Object({})),
              unladenWeight: Type.Optional(Type.String({ minLength: 1 })),
              wheelbase: Type.Optional(Type.Object({})),
            }),
          ),
          financer: Type.String({ minLength: 1 }),
          normsDesc: Type.String({ examples: ['SSCER'] }),
          statusDate: Type.String({ minLength: 1 }),
        }),
      ),
    }),
    IssuedBy: Type.Object({
      Organization: Type.Object({
        Address: Type.Object({
          country: Type.String({ minLength: 1, examples: ['IN'] }),
          district: Type.String({ examples: [''] }),
          house: Type.String({ examples: [''] }),
          landmark: Type.String({ examples: [''] }),
          line1: Type.String({ examples: [''] }),
          line2: Type.String({ examples: [''] }),
          locality: Type.String({ examples: [''] }),
          pin: Type.String({ examples: [''] }),
          state: Type.String({ examples: [''] }),
          type: Type.String({ examples: [''] }),
          vtc: Type.String({ examples: [''] }),
        }),
        code: Type.String({ examples: [''] }),
        name: Type.String({ minLength: 1, examples: [''] }),
        tin: Type.String({ examples: [''] }),
        type: Type.String({ minLength: 1, examples: ['CG'] }),
        uid: Type.String({ examples: [''] }),
      }),
    }),
    IssuedTo: Type.Object({
      Person: Type.Object({
        Address: Type.Object({
          country: Type.String({ minLength: 1, examples: ['IN'] }),
          district: Type.String({ examples: [''] }),
          house: Type.String({ examples: [''] }),
          landmark: Type.String({ examples: [null] }),
          line1: Type.String({ examples: [''] }),
          line2: Type.String({ examples: [''] }),
          locality: Type.String({ examples: [''] }),
          pin: Type.String({ examples: [''] }),
          state: Type.String({ examples: [''] }),
          type: Type.String({ minLength: 1, examples: ['permanent'] }),
          vtc: Type.String({ examples: [''] }),
        }),
        Photo: Type.Object({ format: Type.String() }),
        dob: Type.String({ minLength: 1, examples: ['01-10-1988'] }),
        email: Type.String({ examples: [''] }),
        gender: Type.String({ examples: [''] }),
        maritalStatus: Type.String({ examples: [''] }),
        name: Type.String({ minLength: 1, examples: ['ANAND KUMAR'] }),
        phone: Type.String({ examples: [''] }),
        religion: Type.String({ examples: [''] }),
        swd: Type.String({ minLength: 1, examples: ['PRAMOD KUMAR'] }),
        swdIndicator: Type.String({ minLength: 1, examples: ['S'] }),
        title: Type.String({ examples: [''] }),
        uid: Type.String({ examples: [''] }),
        motherName: Type.Unknown(),
        disabilityStatus: Type.Unknown(),
        category: Type.Unknown(),
      }),
    }),
    expiryDate: Type.Optional(Type.String({ examples: [' '] })),
    issueDate: Type.String({ examples: ['01-01-1980'] }),
    issuedAt: Type.String({ examples: ['New Delhi'] }),
    language: Type.String({ minLength: 1, examples: [99] }),
    name: Type.String({ minLength: 1, examples: ['Vehicle Registration'] }),
    number: Type.Integer({ examples: ['DL01AB1234'] }),
    status: Type.String({ minLength: 1, examples: ['A'] }),
    type: Type.String({ examples: ['RVCER'] }),
    validFromDate: Type.String({ examples: [' '] }),
  },
  { ref: 'VehicleRegistrationSchema' },
)

export type VehicleRegistrationSchema = Static<typeof VehicleRegistrationSchemaSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-APISETU-APIKEY', type: 'apiKey' }
export const ClientIdSecurityScheme = { in: 'header', name: 'X-APISETU-CLIENTID', type: 'apiKey' }

export const _400ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Union([
                Type.Literal('missing_parameter'),
                Type.Literal('invalid_parameter'),
                Type.Literal('invalid_format'),
                Type.Literal('invalid_txnid'),
                Type.Literal('invalid_consentid'),
              ]),
            ),
            errorDescription: Type.Optional(
              Type.Union([
                Type.Literal('Please provide all mandatory parameters'),
                Type.Literal('Bad request'),
                Type.Literal('The format parameter is invalid'),
                Type.Literal('The txnId parameter must be in UUID format'),
                Type.Literal('The consentId parameter must be in UUID format'),
              ]),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Bad request',
}
export const _401ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Union([
                Type.Literal('invalid_authentication'),
                Type.Literal('invalid_authorization'),
              ]),
            ),
            errorDescription: Type.Optional(
              Type.Union([
                Type.Literal('Authentication failed'),
                Type.Literal('You are not authorized to use this API'),
              ]),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Unauthorized access',
}
export const _404ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(
              Type.Union([Type.Literal('record_not_found'), Type.Literal('url_not_found')]),
            ),
            errorDescription: Type.Optional(
              Type.Union([
                Type.Literal('No record found'),
                Type.Literal('Your API url or path is incorrect'),
              ]),
            ),
          }),
        ),
      ),
    },
  },
  description: 'No record found',
}
export const _500ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(Type.Literal('internal_server_error')),
            errorDescription: Type.Optional(Type.Literal('Internal server error')),
          }),
        ),
      ),
    },
  },
  description: 'Internal server error',
}
export const _502ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(Type.Literal('bad_gatewy')),
            errorDescription: Type.Optional(
              Type.Literal('Publisher service returned an invalid response'),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Bad gateway',
}
export const _503ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(Type.Literal('service_unavailable')),
            errorDescription: Type.Optional(
              Type.Literal('Publisher service is temporarily unavailable'),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Service unavailable',
}
export const _504ErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.Optional(Type.Literal('gateway_timeout')),
            errorDescription: Type.Optional(
              Type.Literal('Publisher service did not respond in time'),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Gateway timeout',
}
