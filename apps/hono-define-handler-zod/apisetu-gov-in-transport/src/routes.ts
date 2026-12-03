import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcademicCertificateSchemaSchema = z.object({
  CertificateData: z.object({
    Examination: z.object({
      month: z
        .string()
        .min(1)
        .meta({ examples: ['MARCH'] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['SENION SCHOOL CERTIFICATE EXAMINATION'] }),
      year: z
        .string()
        .min(1)
        .meta({ examples: [2019] }),
    }),
    Performance: z.object({
      Subjects: z.array(
        z.object({
          code: z
            .string()
            .min(1)
            .meta({ examples: [30] }),
          gp: z.string().meta({ examples: [''] }),
          gpMax: z.string().meta({ examples: [''] }),
          grade: z
            .string()
            .min(1)
            .meta({ examples: ['A2'] }),
          marksMax: z.int().meta({ examples: [''] }),
          marksMaxPractical: z.int().meta({ examples: [''] }),
          marksMaxTheory: z.int().meta({ examples: [''] }),
          marksPractical: z.int().meta({ examples: [17] }),
          marksTheory: z.int().meta({ examples: [70] }),
          marksTotal: z.int().meta({ examples: [87] }),
          name: z
            .string()
            .min(1)
            .meta({ examples: ['ECONOMICS'] }),
        }),
      ),
      cgpa: z.string().meta({ examples: [''] }),
      cgpaMax: z.string().meta({ examples: [''] }),
      grade: z.string().meta({ examples: [''] }),
      marksMax: z.string().meta({ examples: [''] }),
      marksTotal: z.string().meta({ examples: [''] }),
      percentage: z.string().meta({ examples: [''] }),
      result: z
        .string()
        .min(1)
        .meta({ examples: ['PASS'] }),
      resultDate: z
        .string()
        .min(1)
        .meta({ examples: ['02-05-2019'] }),
      updateDate: z.string().meta({ examples: [''] }),
    }),
    School: z.object({
      code: z
        .string()
        .min(1)
        .meta({ examples: [20020] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['DELHI PUBLIC SCHOOL GURGAON'] }),
    }),
  }),
  IssuedBy: z.object({
    Organization: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [''] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z.string().meta({ examples: [''] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      code: z.string().meta({ examples: [''] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['Central Board of Secondary Education'] }),
      tin: z.string().meta({ examples: [''] }),
      type: z
        .string()
        .min(1)
        .meta({ examples: ['CG'] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  IssuedTo: z.object({
    Person: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [null] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z
          .string()
          .min(1)
          .meta({ examples: ['permanent'] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      Photo: z.object({ format: z.string() }),
      category: z
        .string()
        .min(1)
        .meta({ examples: ['SC'] }),
      disabilityStatus: z.string().meta({ examples: [''] }),
      dob: z
        .string()
        .min(1)
        .meta({ examples: ['01-10-1988'] }),
      email: z.string().meta({ examples: [''] }),
      gender: z.string().meta({ examples: [''] }),
      maritalStatus: z.string().meta({ examples: [''] }),
      motherName: z
        .string()
        .min(1)
        .meta({ examples: ['SUNITA DEVI'] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['ANAND KUMAR'] }),
      phone: z.string().meta({ examples: [''] }),
      religion: z.string().meta({ examples: [''] }),
      swd: z
        .string()
        .min(1)
        .meta({ examples: ['PRAMOD KUMAR'] }),
      swdIndicator: z
        .string()
        .min(1)
        .meta({ examples: ['S'] }),
      title: z.string().meta({ examples: [''] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  issueDate: z.string().meta({ examples: [' '] }),
  issuedAt: z.string().meta({ examples: [''] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Secondary School Certificate'] }),
  number: z.int().meta({ examples: [1100044] }),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['SSCER'] }),
  validFromDate: z.string().meta({ examples: [' '] }),
})

export type AcademicCertificateSchema = z.infer<typeof AcademicCertificateSchemaSchema>

export const ConsentArtifactSchemaSchema = z.object({
  consent: z.object({
    consentId: z
      .uuid()
      .min(1)
      .meta({
        description: 'A unique consent id in UUID format.',
        examples: ['ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba'],
      }),
    data: z.object({ id: z.string().min(1) }),
    dataConsumer: z.object({ id: z.string().min(1) }),
    dataProvider: z.object({ id: z.string().min(1) }),
    permission: z.object({
      access: z.string().min(1),
      dateRange: z.object({
        from: z.iso
          .datetime({ offset: true })
          .min(1)
          .meta({
            description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
          }),
        to: z.iso
          .datetime({ offset: true })
          .min(1)
          .meta({
            description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
          }),
      }),
      frequency: z.object({ repeats: z.number(), unit: z.string().min(1), value: z.number() }),
    }),
    purpose: z.object({ description: z.string().min(1) }),
    timestamp: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
      }),
    user: z.object({
      email: z.string().min(1),
      idNumber: z.string().min(1),
      idType: z.string().min(1),
      mobile: z.string().min(1),
    }),
  }),
  signature: z.object({ signature: z.string() }),
})

export type ConsentArtifactSchema = z.infer<typeof ConsentArtifactSchemaSchema>

export const DrivingLicenseSchemaSchema = z.object({
  CertificateData: z.object({
    DrivingLicense: z
      .object({
        abbreviation: z.string().meta({ examples: ['MCWG'] }),
        code: z
          .string()
          .min(1)
          .meta({ examples: ['NT'] }),
        description: z.string().meta({ examples: ['Motor Cycle with Gear(Non Transport)'] }),
        endorseDate: z.string().meta({ examples: ['01-01-1990'] }),
        issueDate: z.string(),
      })
      .exactOptional(),
  }),
  IssuedBy: z.object({
    Organization: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [''] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z.string().meta({ examples: ['present'] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      code: z.string().meta({ examples: [''] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: [''] }),
      tin: z.string().meta({ examples: [''] }),
      type: z
        .string()
        .min(1)
        .meta({ examples: ['CG'] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  IssuedTo: z.object({
    Person: z
      .looseObject({
        Address: z.object({
          country: z
            .string()
            .min(1)
            .meta({ examples: ['IN'] }),
          district: z.string().meta({ examples: [''] }),
          house: z.string().meta({ examples: [''] }),
          landmark: z.string().meta({ examples: [null] }),
          line1: z.string().meta({ examples: [''] }),
          line2: z.string().meta({ examples: [''] }),
          locality: z.string().meta({ examples: [''] }),
          pin: z.string().meta({ examples: [''] }),
          state: z.string().meta({ examples: [''] }),
          type: z
            .string()
            .min(1)
            .meta({ examples: ['permanent'] }),
          vtc: z.string().meta({ examples: [''] }),
        }),
        Photo: z.object({ format: z.string() }),
        dob: z
          .string()
          .min(1)
          .meta({ examples: ['01-10-1988'] }),
        email: z.string().meta({ examples: [''] }),
        gender: z.string().meta({ examples: ['M'] }),
        maritalStatus: z.string().meta({ examples: [''] }),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['ANAND KUMAR'] }),
        phone: z.string().meta({ examples: [''] }),
        religion: z.string().meta({ examples: [''] }),
        swd: z
          .string()
          .min(1)
          .meta({ examples: ['PRAMOD KUMAR'] }),
        swdIndicator: z
          .string()
          .min(1)
          .meta({ examples: ['S'] }),
        title: z.string().meta({ examples: [''] }),
        uid: z.string().meta({ examples: [''] }),
      })
      .refine((val) => ['motherName', 'disabilityStatus', 'category'].every((key) => key in val)),
  }),
  expiryDate: z
    .string()
    .meta({ examples: ['31-12-2010'] })
    .exactOptional(),
  issueDate: z.string().meta({ examples: ['01-01-1990'] }),
  issuedAt: z.string().meta({ examples: ['New Delhi'] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Driving License'] }),
  number: z.int().meta({ examples: ['DL012345678'] }),
  prevNumber: z
    .int()
    .meta({ examples: [1234] })
    .exactOptional(),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['DRVLC'] }),
  validFromDate: z.string().meta({ examples: ['01-01-1990'] }),
})

export type DrivingLicenseSchema = z.infer<typeof DrivingLicenseSchemaSchema>

export const VehicleRegistrationSchemaSchema = z.object({
  CertificateData: z.object({
    VehicleRegistration: z
      .object({
        Insurance: z
          .object({
            companyName: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            policyNo: z.string().min(1).exactOptional(),
            validTill: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
          })
          .exactOptional(),
        Vehicle: z
          .object({
            chasisNo: z.string().min(1).exactOptional(),
            class: z.object({}).exactOptional(),
            color: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            cubicCapacity: z.object({}).exactOptional(),
            cylinder: z.object({}).exactOptional(),
            engineNo: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            fitTill: z.object({}).exactOptional(),
            fuelDesc: z.object({}).exactOptional(),
            make: z.object({}).exactOptional(),
            mfgDate: z.object({}).exactOptional(),
            model: z.string().min(1).exactOptional(),
            seatCapacity: z.string().min(1).exactOptional(),
            sleeperCapacity: z.string().min(1).exactOptional(),
            standingCapacity: z.object({}).exactOptional(),
            unladenWeight: z.string().min(1).exactOptional(),
            wheelbase: z.object({}).exactOptional(),
          })
          .exactOptional(),
        financer: z.string().min(1),
        normsDesc: z.string().meta({ examples: ['SSCER'] }),
        statusDate: z.string().min(1),
      })
      .exactOptional(),
  }),
  IssuedBy: z.object({
    Organization: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [''] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z.string().meta({ examples: [''] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      code: z.string().meta({ examples: [''] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: [''] }),
      tin: z.string().meta({ examples: [''] }),
      type: z
        .string()
        .min(1)
        .meta({ examples: ['CG'] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  IssuedTo: z.object({
    Person: z
      .looseObject({
        Address: z.object({
          country: z
            .string()
            .min(1)
            .meta({ examples: ['IN'] }),
          district: z.string().meta({ examples: [''] }),
          house: z.string().meta({ examples: [''] }),
          landmark: z.string().meta({ examples: [null] }),
          line1: z.string().meta({ examples: [''] }),
          line2: z.string().meta({ examples: [''] }),
          locality: z.string().meta({ examples: [''] }),
          pin: z.string().meta({ examples: [''] }),
          state: z.string().meta({ examples: [''] }),
          type: z
            .string()
            .min(1)
            .meta({ examples: ['permanent'] }),
          vtc: z.string().meta({ examples: [''] }),
        }),
        Photo: z.object({ format: z.string() }),
        dob: z
          .string()
          .min(1)
          .meta({ examples: ['01-10-1988'] }),
        email: z.string().meta({ examples: [''] }),
        gender: z.string().meta({ examples: [''] }),
        maritalStatus: z.string().meta({ examples: [''] }),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['ANAND KUMAR'] }),
        phone: z.string().meta({ examples: [''] }),
        religion: z.string().meta({ examples: [''] }),
        swd: z
          .string()
          .min(1)
          .meta({ examples: ['PRAMOD KUMAR'] }),
        swdIndicator: z
          .string()
          .min(1)
          .meta({ examples: ['S'] }),
        title: z.string().meta({ examples: [''] }),
        uid: z.string().meta({ examples: [''] }),
      })
      .refine((val) => ['motherName', 'disabilityStatus', 'category'].every((key) => key in val)),
  }),
  expiryDate: z
    .string()
    .meta({ examples: [' '] })
    .exactOptional(),
  issueDate: z.string().meta({ examples: ['01-01-1980'] }),
  issuedAt: z.string().meta({ examples: ['New Delhi'] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Vehicle Registration'] }),
  number: z.int().meta({ examples: ['DL01AB1234'] }),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['RVCER'] }),
  validFromDate: z.string().meta({ examples: [' '] }),
})

export type VehicleRegistrationSchema = z.infer<typeof VehicleRegistrationSchemaSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-APISETU-APIKEY', type: 'apiKey' }
export const ClientIdSecurityScheme = { in: 'header', name: 'X-APISETU-CLIENTID', type: 'apiKey' }

export const _400ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z
          .enum([
            'missing_parameter',
            'invalid_parameter',
            'invalid_format',
            'invalid_txnid',
            'invalid_consentid',
          ])
          .exactOptional(),
        errorDescription: z
          .enum([
            'Please provide all mandatory parameters',
            'Bad request',
            'The format parameter is invalid',
            'The txnId parameter must be in UUID format',
            'The consentId parameter must be in UUID format',
          ])
          .exactOptional(),
      }),
    },
  },
  description: 'Bad request',
}
export const _401ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.enum(['invalid_authentication', 'invalid_authorization']).exactOptional(),
        errorDescription: z
          .enum(['Authentication failed', 'You are not authorized to use this API'])
          .exactOptional(),
      }),
    },
  },
  description: 'Unauthorized access',
}
export const _404ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.enum(['record_not_found', 'url_not_found']).exactOptional(),
        errorDescription: z
          .enum(['No record found', 'Your API url or path is incorrect'])
          .exactOptional(),
      }),
    },
  },
  description: 'No record found',
}
export const _500ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.literal('internal_server_error').exactOptional(),
        errorDescription: z.literal('Internal server error').exactOptional(),
      }),
    },
  },
  description: 'Internal server error',
}
export const _502ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.literal('bad_gatewy').exactOptional(),
        errorDescription: z
          .literal('Publisher service returned an invalid response')
          .exactOptional(),
      }),
    },
  },
  description: 'Bad gateway',
}
export const _503ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.literal('service_unavailable').exactOptional(),
        errorDescription: z.literal('Publisher service is temporarily unavailable').exactOptional(),
      }),
    },
  },
  description: 'Service unavailable',
}
export const _504ErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.literal('gateway_timeout').exactOptional(),
        errorDescription: z.literal('Publisher service did not respond in time').exactOptional(),
      }),
    },
  },
  description: 'Gateway timeout',
}

export const postDrvlcCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        DOB: z
          .string()
          .meta({ description: 'Date of birth in DD-MM-YYYY format', examples: ['31-12-1980'] }),
        FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
        UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
        dlno: z
          .string()
          .meta({
            description: 'Driving License No',
            examples: ['TN0119920009646. As per your Driving License.'],
          }),
      })
      .exactOptional(),
    consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
    format: z
      .enum(['xml', 'pdf'])
      .meta({ description: 'The format of the certificate in response.' }),
    txnId: z
      .uuid()
      .meta({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
  }),
})

export const postFitcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
        UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
        chasis_no: z.string().meta({ description: 'Chassis No', examples: ['MBLKC12EFBGJ08420'] }),
        reg_no: z
          .string()
          .meta({ description: 'Vehicle Registration No', examples: ['DL01AA0101'] }),
        swd_name: z
          .string()
          .meta({ description: 'Son / Wife / Daughter of', examples: ['Person Name'] }),
      })
      .exactOptional(),
    consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
    format: z
      .enum(['xml', 'pdf'])
      .meta({ description: 'The format of the certificate in response.' }),
    txnId: z
      .uuid()
      .meta({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
  }),
})

export const postRvcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
        UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
        chasis_no: z
          .string()
          .meta({
            description: 'Chassis No',
            examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
          }),
        reg_no: z
          .string()
          .meta({
            description: 'Registration No',
            examples: ['DL01AA0101. As per your Vehicle Registration Certificate.'],
          }),
      })
      .exactOptional(),
    consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
    format: z
      .enum(['xml', 'pdf'])
      .meta({ description: 'The format of the certificate in response.' }),
    txnId: z
      .uuid()
      .meta({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
  }),
})

export const postVhinscCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
        UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
        chasis_no: z.string().meta({ description: 'Chassis No', examples: ['MA3EJKD1S00A06535'] }),
        reg_no: z
          .string()
          .meta({ description: 'Vehicle Registration No', examples: ['DL01AA0101'] }),
        swd_name: z
          .string()
          .meta({ description: 'Son / Wife / Daughter of', examples: ['Veer Pratap Singh'] }),
      })
      .exactOptional(),
    consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
    format: z.literal('pdf').meta({ description: 'The format of the certificate in response.' }),
    txnId: z
      .uuid()
      .meta({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
  }),
})

export const postVhtaxCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
        UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
        chasis_no: z
          .string()
          .meta({
            description: 'Chassis No',
            examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
          }),
        reg_no: z
          .string()
          .meta({
            description: 'Vehicle Registration No',
            examples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
          }),
        swd_name: z
          .string()
          .meta({
            description: 'Son / Wife / Daughter of',
            examples: ['Person Name. As per your Vehicle Registration Certificate'],
          }),
      })
      .exactOptional(),
    consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
    format: z.literal('pdf').meta({ description: 'The format of the certificate in response.' }),
    txnId: z
      .uuid()
      .meta({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
  }),
})
