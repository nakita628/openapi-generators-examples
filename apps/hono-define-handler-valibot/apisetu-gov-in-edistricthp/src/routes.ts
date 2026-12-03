import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcademicCertificateSchemaSchema = v.object({
  CertificateData: v.object({
    Examination: v.object({
      month: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['MARCH'] })),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['SENION SCHOOL CERTIFICATE EXAMINATION'] }),
      ),
      year: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [2019] })),
    }),
    Performance: v.object({
      Subjects: v.array(
        v.object({
          code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [30] })),
          gp: v.pipe(v.string(), v.metadata({ examples: [''] })),
          gpMax: v.pipe(v.string(), v.metadata({ examples: [''] })),
          grade: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['A2'] })),
          marksMax: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [''] })),
          marksMaxPractical: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [''] }),
          ),
          marksMaxTheory: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [''] })),
          marksPractical: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
          marksTheory: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [70] })),
          marksTotal: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.metadata({ examples: ['ECONOMICS'] }),
          ),
        }),
      ),
      cgpa: v.pipe(v.string(), v.metadata({ examples: [''] })),
      cgpaMax: v.pipe(v.string(), v.metadata({ examples: [''] })),
      grade: v.pipe(v.string(), v.metadata({ examples: [''] })),
      marksMax: v.pipe(v.string(), v.metadata({ examples: [''] })),
      marksTotal: v.pipe(v.string(), v.metadata({ examples: [''] })),
      percentage: v.pipe(v.string(), v.metadata({ examples: [''] })),
      result: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['PASS'] })),
      resultDate: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['02-05-2019'] }),
      ),
      updateDate: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
    School: v.object({
      code: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [20020] })),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['DELHI PUBLIC SCHOOL GURGAON'] }),
      ),
    }),
  }),
  IssuedBy: v.object({
    Organization: v.object({
      Address: v.object({
        country: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['IN'] })),
        district: v.pipe(v.string(), v.metadata({ examples: [''] })),
        house: v.pipe(v.string(), v.metadata({ examples: [''] })),
        landmark: v.pipe(v.string(), v.metadata({ examples: [''] })),
        line1: v.pipe(v.string(), v.metadata({ examples: [''] })),
        line2: v.pipe(v.string(), v.metadata({ examples: [''] })),
        locality: v.pipe(v.string(), v.metadata({ examples: [''] })),
        pin: v.pipe(v.string(), v.metadata({ examples: [''] })),
        state: v.pipe(v.string(), v.metadata({ examples: [''] })),
        type: v.pipe(v.string(), v.metadata({ examples: [''] })),
        vtc: v.pipe(v.string(), v.metadata({ examples: [''] })),
      }),
      code: v.pipe(v.string(), v.metadata({ examples: [''] })),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['Central Board of Secondary Education'] }),
      ),
      tin: v.pipe(v.string(), v.metadata({ examples: [''] })),
      type: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['CG'] })),
      uid: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  }),
  IssuedTo: v.object({
    Person: v.object({
      Address: v.object({
        country: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['IN'] })),
        district: v.pipe(v.string(), v.metadata({ examples: [''] })),
        house: v.pipe(v.string(), v.metadata({ examples: [''] })),
        landmark: v.pipe(v.string(), v.metadata({ examples: [null] })),
        line1: v.pipe(v.string(), v.metadata({ examples: [''] })),
        line2: v.pipe(v.string(), v.metadata({ examples: [''] })),
        locality: v.pipe(v.string(), v.metadata({ examples: [''] })),
        pin: v.pipe(v.string(), v.metadata({ examples: [''] })),
        state: v.pipe(v.string(), v.metadata({ examples: [''] })),
        type: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['permanent'] }),
        ),
        vtc: v.pipe(v.string(), v.metadata({ examples: [''] })),
      }),
      Photo: v.object({ format: v.string() }),
      category: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SC'] })),
      disabilityStatus: v.pipe(v.string(), v.metadata({ examples: [''] })),
      dob: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['01-10-1988'] })),
      email: v.pipe(v.string(), v.metadata({ examples: [''] })),
      gender: v.pipe(v.string(), v.metadata({ examples: [''] })),
      maritalStatus: v.pipe(v.string(), v.metadata({ examples: [''] })),
      motherName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['SUNITA DEVI'] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['ANAND KUMAR'] }),
      ),
      phone: v.pipe(v.string(), v.metadata({ examples: [''] })),
      religion: v.pipe(v.string(), v.metadata({ examples: [''] })),
      swd: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['PRAMOD KUMAR'] }),
      ),
      swdIndicator: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['S'] })),
      title: v.pipe(v.string(), v.metadata({ examples: [''] })),
      uid: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  }),
  issueDate: v.pipe(v.string(), v.metadata({ examples: [' '] })),
  issuedAt: v.pipe(v.string(), v.metadata({ examples: [''] })),
  language: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [99] })),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['Secondary School Certificate'] }),
  ),
  number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1100044] })),
  status: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['A'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['SSCER'] })),
  validFromDate: v.pipe(v.string(), v.metadata({ examples: [' '] })),
})

export type AcademicCertificateSchema = v.InferOutput<typeof AcademicCertificateSchemaSchema>

export const ConsentArtifactSchemaSchema = v.object({
  consent: v.object({
    consentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('A unique consent id in UUID format.'),
      v.metadata({ examples: ['ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba'] }),
    ),
    data: v.object({ id: v.pipe(v.string(), v.minCodePoints(1)) }),
    dataConsumer: v.object({ id: v.pipe(v.string(), v.minCodePoints(1)) }),
    dataProvider: v.object({ id: v.pipe(v.string(), v.minCodePoints(1)) }),
    permission: v.object({
      access: v.pipe(v.string(), v.minCodePoints(1)),
      dateRange: v.object({
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
        ),
      }),
      frequency: v.object({
        repeats: v.number(),
        unit: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.number(),
      }),
    }),
    purpose: v.object({ description: v.pipe(v.string(), v.minCodePoints(1)) }),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ'),
    ),
    user: v.object({
      email: v.pipe(v.string(), v.minCodePoints(1)),
      idNumber: v.pipe(v.string(), v.minCodePoints(1)),
      idType: v.pipe(v.string(), v.minCodePoints(1)),
      mobile: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  }),
  signature: v.object({ signature: v.string() }),
})

export type ConsentArtifactSchema = v.InferOutput<typeof ConsentArtifactSchemaSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-APISETU-APIKEY', type: 'apiKey' }
export const ClientIdSecurityScheme = { in: 'header', name: 'X-APISETU-CLIENTID', type: 'apiKey' }

export const _400ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.picklist([
            'missing_parameter',
            'invalid_parameter',
            'invalid_format',
            'invalid_txnid',
            'invalid_consentid',
          ]),
          errorDescription: v.picklist([
            'Please provide all mandatory parameters',
            'Bad request',
            'The format parameter is invalid',
            'The txnId parameter must be in UUID format',
            'The consentId parameter must be in UUID format',
          ]),
        }),
      ),
    },
  },
  description: 'Bad request',
}
export const _401ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.picklist(['invalid_authentication', 'invalid_authorization']),
          errorDescription: v.picklist([
            'Authentication failed',
            'You are not authorized to use this API',
          ]),
        }),
      ),
    },
  },
  description: 'Unauthorized access',
}
export const _404ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.picklist(['record_not_found', 'url_not_found']),
          errorDescription: v.picklist(['No record found', 'Your API url or path is incorrect']),
        }),
      ),
    },
  },
  description: 'No record found',
}
export const _500ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.literal('internal_server_error'),
          errorDescription: v.literal('Internal server error'),
        }),
      ),
    },
  },
  description: 'Internal server error',
}
export const _502ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.literal('bad_gatewy'),
          errorDescription: v.literal('Publisher service returned an invalid response'),
        }),
      ),
    },
  },
  description: 'Bad gateway',
}
export const _503ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.literal('service_unavailable'),
          errorDescription: v.literal('Publisher service is temporarily unavailable'),
        }),
      ),
    },
  },
  description: 'Service unavailable',
}
export const _504ErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          error: v.literal('gateway_timeout'),
          errorDescription: v.literal('Publisher service did not respond in time'),
        }),
      ),
    },
  },
  description: 'Gateway timeout',
}

export const postAecmwCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postAemtwCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postAgcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postAlimwCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postArcmwCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postArmtwCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postBacerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postBhcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postBpcrdCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postBtcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postCecerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postChcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postClcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postCoprgCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postDccerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postDmcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postDpicrCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postDtcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postErcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postFfcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postIgcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postIncerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postLhcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postMncerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postMnrgaCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postObcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postRacerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postRmcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postSecerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postShcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postSicrdCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})

export const postSrcerCertificateHandler = defineHandler({
  json: v.object({
    certificateParameters: v.optional(
      v.object({
        UDF1: v.pipe(
          v.string(),
          v.description('ApplicationNumber'),
          v.metadata({ examples: ['I991C0L16978'] }),
        ),
      }),
    ),
    consentArtifact: v.optional(ConsentArtifactSchemaSchema),
    format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
    txnId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
      v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
    ),
  }),
})
