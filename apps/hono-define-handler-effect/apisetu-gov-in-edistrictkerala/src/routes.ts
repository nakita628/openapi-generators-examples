import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AcademicCertificateSchemaSchema = Schema.Struct({
  CertificateData: Schema.Struct({
    Examination: Schema.Struct({
      month: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['MARCH'] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SENION SCHOOL CERTIFICATE EXAMINATION'] }),
      year: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [2019] }),
    }),
    Performance: Schema.Struct({
      Subjects: Schema.Array(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [30] }),
          gp: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          gpMax: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          grade: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['A2'] }),
          marksMax: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [''] }),
          marksMaxPractical: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [''],
          }),
          marksMaxTheory: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [''],
          }),
          marksPractical: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [17],
          }),
          marksTheory: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [70] }),
          marksTotal: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [87] }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['ECONOMICS'] }),
        }),
      ),
      cgpa: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      cgpaMax: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      grade: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      marksMax: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      marksTotal: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      percentage: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      result: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['PASS'] }),
      resultDate: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['02-05-2019'] }),
      updateDate: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
    School: Schema.Struct({
      code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [20020] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['DELHI PUBLIC SCHOOL GURGAON'] }),
    }),
  }),
  IssuedBy: Schema.Struct({
    Organization: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      code: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['Central Board of Secondary Education'] }),
      tin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['CG'] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  IssuedTo: Schema.Struct({
    Person: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['permanent'] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      Photo: Schema.Struct({ format: Schema.String }),
      category: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SC'] }),
      disabilityStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      dob: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['01-10-1988'] }),
      email: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      gender: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      maritalStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      motherName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SUNITA DEVI'] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['ANAND KUMAR'] }),
      phone: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      religion: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      swd: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['PRAMOD KUMAR'] }),
      swdIndicator: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['S'] }),
      title: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  issueDate: Schema.String.annotate({ jsonSchemaExamples: [' '] }),
  issuedAt: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: [99] }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['Secondary School Certificate'] }),
  number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1100044] }),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['A'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['SSCER'] }),
  validFromDate: Schema.String.annotate({ jsonSchemaExamples: [' '] }),
})

export type AcademicCertificateSchema = Schema.Schema.Type<typeof AcademicCertificateSchemaSchema>

export const CasteCertificateSchemaSchema = Schema.Struct({
  CertificateData: Schema.Struct({
    category: Schema.Literals(['SC', 'ST', 'OBC', 'GC']),
    description: Schema.String,
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    subCategory: Schema.String,
  }),
  IssuedBy: Schema.Struct({
    Organization: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.annotate({ jsonSchemaExamples: ['present'] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      code: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [''] }),
      tin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['CG'] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  IssuedTo: Schema.Struct({
    Person: Schema.StructWithRest(
      Schema.Struct({
        Address: Schema.Struct({
          country: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['IN'] }),
          district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          landmark: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['permanent'] }),
          vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        }),
        Photo: Schema.Struct({ format: Schema.String }),
        dob: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: [''] }),
        email: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        gender: Schema.String.annotate({ jsonSchemaExamples: ['M'] }),
        maritalStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: [''] }),
        phone: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        religion: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        swd: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['PRAMOD KUMAR'] }),
        swdIndicator: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['S'] }),
        title: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        ['motherName', 'disabilityStatus', 'category'].every((key) => key in input),
      ),
    ),
  }),
  expiryDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [' '] })),
  issueDate: Schema.String.annotate({ jsonSchemaExamples: ['01-01-1980'] }),
  issuedAt: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: [99] }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['Caste Certificate'] }),
  number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['C012345'] }),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['A'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['CTCER'] }),
  validFromDate: Schema.String.annotate({ jsonSchemaExamples: ['01-01-1980'] }),
})

export type CasteCertificateSchema = Schema.Schema.Type<typeof CasteCertificateSchemaSchema>

export const ConsentArtifactSchemaSchema = Schema.Struct({
  consent: Schema.Struct({
    consentId: Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'A unique consent id in UUID format.',
      jsonSchemaExamples: ['ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba'],
    }),
    data: Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    dataConsumer: Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    dataProvider: Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    permission: Schema.Struct({
      access: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      dateRange: Schema.Struct({
        from: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
        }),
        to: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
        }),
      }),
      frequency: Schema.Struct({
        repeats: Schema.Number,
        unit: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        value: Schema.Number,
      }),
    }),
    purpose: Schema.Struct({
      description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
    }),
    user: Schema.Struct({
      email: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      idNumber: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      idType: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      mobile: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  }),
  signature: Schema.Struct({ signature: Schema.String }),
})

export type ConsentArtifactSchema = Schema.Schema.Type<typeof ConsentArtifactSchemaSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-APISETU-APIKEY', type: 'apiKey' }
export const ClientIdSecurityScheme = { in: 'header', name: 'X-APISETU-CLIENTID', type: 'apiKey' }

export const _400ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals([
            'missing_parameter',
            'invalid_parameter',
            'invalid_format',
            'invalid_txnid',
            'invalid_consentid',
          ]),
        ),
        errorDescription: Schema.optionalKey(
          Schema.Literals([
            'Please provide all mandatory parameters',
            'Bad request',
            'The format parameter is invalid',
            'The txnId parameter must be in UUID format',
            'The consentId parameter must be in UUID format',
          ]),
        ),
      }),
    },
  },
  description: 'Bad request',
}
export const _401ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals(['invalid_authentication', 'invalid_authorization']),
        ),
        errorDescription: Schema.optionalKey(
          Schema.Literals(['Authentication failed', 'You are not authorized to use this API']),
        ),
      }),
    },
  },
  description: 'Unauthorized access',
}
export const _404ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literals(['record_not_found', 'url_not_found'])),
        errorDescription: Schema.optionalKey(
          Schema.Literals(['No record found', 'Your API url or path is incorrect']),
        ),
      }),
    },
  },
  description: 'No record found',
}
export const _500ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('internal_server_error')),
        errorDescription: Schema.optionalKey(Schema.Literal('Internal server error')),
      }),
    },
  },
  description: 'Internal server error',
}
export const _502ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('bad_gatewy')),
        errorDescription: Schema.optionalKey(
          Schema.Literal('Publisher service returned an invalid response'),
        ),
      }),
    },
  },
  description: 'Bad gateway',
}
export const _503ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('service_unavailable')),
        errorDescription: Schema.optionalKey(
          Schema.Literal('Publisher service is temporarily unavailable'),
        ),
      }),
    },
  },
  description: 'Service unavailable',
}
export const _504ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('gateway_timeout')),
        errorDescription: Schema.optionalKey(
          Schema.Literal('Publisher service did not respond in time'),
        ),
      }),
    },
  },
  description: 'Gateway timeout',
}

export const postCmcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postCncerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postCtcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postDmcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postDpcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postDscerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postFmcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postIdcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postImcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postIncerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postLfcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postLhcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postLocerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postMncerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postNrcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postNtcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postOscerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postPncerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postPscerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postRlcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postRscerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postSlcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postVlcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postWwcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          aplno: Schema.String.annotate({
            description: 'Application Number',
            jsonSchemaExamples: ['564323'],
          }),
          certno: Schema.String.annotate({
            description: 'Certificate Number',
            jsonSchemaExamples: ['342567'],
          }),
          sccd: Schema.String.annotate({
            description: 'Security Code',
            jsonSchemaExamples: ['QASE5'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})
