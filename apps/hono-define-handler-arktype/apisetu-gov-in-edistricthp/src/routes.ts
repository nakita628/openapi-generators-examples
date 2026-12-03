import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcademicCertificateSchemaSchema = type({
  CertificateData: type({
    Examination: type({
      month: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      year: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    Performance: type({
      Subjects: type(
        type({
          code: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          gp: 'string',
          gpMax: 'string',
          grade: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          marksMax: 'number.integer',
          marksMaxPractical: 'number.integer',
          marksMaxTheory: 'number.integer',
          marksPractical: 'number.integer',
          marksTheory: 'number.integer',
          marksTotal: 'number.integer',
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ).array(),
      cgpa: 'string',
      cgpaMax: 'string',
      grade: 'string',
      marksMax: 'string',
      marksTotal: 'string',
      percentage: 'string',
      result: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      resultDate: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      updateDate: 'string',
    }),
    School: type({
      code: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  }),
  IssuedBy: type({
    Organization: type({
      Address: type({
        country: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        district: 'string',
        house: 'string',
        landmark: 'string',
        line1: 'string',
        line2: 'string',
        locality: 'string',
        pin: 'string',
        state: 'string',
        type: 'string',
        vtc: 'string',
      }),
      code: 'string',
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      tin: 'string',
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      uid: 'string',
    }),
  }),
  IssuedTo: type({
    Person: type({
      Address: type({
        country: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        district: 'string',
        house: 'string',
        landmark: 'string',
        line1: 'string',
        line2: 'string',
        locality: 'string',
        pin: 'string',
        state: 'string',
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vtc: 'string',
      }),
      Photo: type({ format: 'string' }),
      category: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      disabilityStatus: 'string',
      dob: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      email: 'string',
      gender: 'string',
      maritalStatus: 'string',
      motherName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      phone: 'string',
      religion: 'string',
      swd: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      swdIndicator: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      title: 'string',
      uid: 'string',
    }),
  }),
  issueDate: 'string',
  issuedAt: 'string',
  language: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  number: 'number.integer',
  status: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: 'string',
  validFromDate: 'string',
})

export type AcademicCertificateSchema = typeof AcademicCertificateSchemaSchema.infer

export const ConsentArtifactSchemaSchema = type({
  consent: type({
    consentId: type('string.uuid')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('A unique consent id in UUID format.'),
    data: type({
      id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    dataConsumer: type({
      id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    dataProvider: type({
      id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    permission: type({
      access: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      dateRange: type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
      }),
      frequency: type({
        repeats: 'number',
        unit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: 'number',
      }),
    }),
    purpose: type({
      description: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
    timestamp: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
    user: type({
      email: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      idNumber: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      idType: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      mobile: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  }),
  signature: type({ signature: 'string' }),
})

export type ConsentArtifactSchema = typeof ConsentArtifactSchemaSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'X-APISETU-APIKEY', type: 'apiKey' }
export const ClientIdSecurityScheme = { in: 'header', name: 'X-APISETU-CLIENTID', type: 'apiKey' }

export const _400ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?':
          "'missing_parameter' | 'invalid_parameter' | 'invalid_format' | 'invalid_txnid' | 'invalid_consentid'",
        'errorDescription?':
          "'Please provide all mandatory parameters' | 'Bad request' | 'The format parameter is invalid' | 'The txnId parameter must be in UUID format' | 'The consentId parameter must be in UUID format'",
      }),
    },
  },
  description: 'Bad request',
}
export const _401ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?': "'invalid_authentication' | 'invalid_authorization'",
        'errorDescription?': "'Authentication failed' | 'You are not authorized to use this API'",
      }),
    },
  },
  description: 'Unauthorized access',
}
export const _404ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?': "'record_not_found' | 'url_not_found'",
        'errorDescription?': "'No record found' | 'Your API url or path is incorrect'",
      }),
    },
  },
  description: 'No record found',
}
export const _500ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?': "'internal_server_error'",
        'errorDescription?': "'Internal server error'",
      }),
    },
  },
  description: 'Internal server error',
}
export const _502ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?': "'bad_gatewy'",
        'errorDescription?': "'Publisher service returned an invalid response'",
      }),
    },
  },
  description: 'Bad gateway',
}
export const _503ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?': "'service_unavailable'",
        'errorDescription?': "'Publisher service is temporarily unavailable'",
      }),
    },
  },
  description: 'Service unavailable',
}
export const _504ErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        'error?': "'gateway_timeout'",
        'errorDescription?': "'Publisher service did not respond in time'",
      }),
    },
  },
  description: 'Gateway timeout',
}

export const postAecmwCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postAemtwCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postAgcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postAlimwCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postArcmwCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postArmtwCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postBacerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postBhcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postBpcrdCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postBtcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postCecerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postChcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postClcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postCoprgCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postDccerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postDmcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postDpicrCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postDtcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postErcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postFfcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postIgcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postIncerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postLhcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postMncerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postMnrgaCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postObcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postRacerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postRmcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postSecerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postShcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postSicrdCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})

export const postSrcerCertificateHandler = defineHandler({
  json: {
    '~standard': type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    })['~standard'],
  },
})
