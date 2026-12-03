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

export const CasteCertificateSchemaSchema = z.object({
  CertificateData: z.object({
    category: z.enum(['SC', 'ST', 'OBC', 'GC']),
    description: z.string(),
    name: z.string().min(1),
    subCategory: z.string(),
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
          .meta({ examples: [''] }),
        email: z.string().meta({ examples: [''] }),
        gender: z.string().meta({ examples: ['M'] }),
        maritalStatus: z.string().meta({ examples: [''] }),
        name: z
          .string()
          .min(1)
          .meta({ examples: [''] }),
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
  issuedAt: z.string().meta({ examples: [''] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Caste Certificate'] }),
  number: z.int().meta({ examples: ['C012345'] }),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['CTCER'] }),
  validFromDate: z.string().meta({ examples: ['01-01-1980'] }),
})

export type CasteCertificateSchema = z.infer<typeof CasteCertificateSchemaSchema>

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

export const postCmcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postCncerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postCtcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postDmcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postDpcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postDscerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postFmcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postIdcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postImcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postIncerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postLfcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postLhcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postLocerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postMncerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postNrcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postNtcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postOscerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postPncerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postPscerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postRlcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postRscerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postSlcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postVlcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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

export const postWwcerCertificateHandler = defineHandler({
  json: z.object({
    certificateParameters: z
      .object({
        aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
        certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
        sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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
