import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  APIClassifierTaxonomyOutSchema,
  APIClassifiersStatusOutSchema,
  APIKeyOutSchema,
  APIPeriodUsageOutSchema,
  APIServicesOutSchema,
  APIUsageAggregatedOutSchema,
  APIUsageHistoryOutSchema,
  BatchCorridorInSchema,
  BatchCorridorOutSchema,
  BatchFirstLastNameDiasporaedOutSchema,
  BatchFirstLastNameGenderInSchema,
  BatchFirstLastNameGenderedOutSchema,
  BatchFirstLastNameGeoInSchema,
  BatchFirstLastNameGeoSubclassificationOutSchema,
  BatchFirstLastNameGeoZippedInSchema,
  BatchFirstLastNameInSchema,
  BatchFirstLastNameOriginedOutSchema,
  BatchFirstLastNamePhoneCodedOutSchema,
  BatchFirstLastNamePhoneNumberGeoInSchema,
  BatchFirstLastNamePhoneNumberInSchema,
  BatchFirstLastNameUSRaceEthnicityOutSchema,
  BatchMatchPersonalFirstLastNameInSchema,
  BatchNameGeoInSchema,
  BatchNameInSchema,
  BatchNameMatchCandidatesOutSchema,
  BatchNameMatchedOutSchema,
  BatchPersonalNameCastegroupOutSchema,
  BatchPersonalNameGenderedOutSchema,
  BatchPersonalNameGeoInSchema,
  BatchPersonalNameGeoOutSchema,
  BatchPersonalNameGeoSubdivisionInSchema,
  BatchPersonalNameInSchema,
  BatchPersonalNameParsedOutSchema,
  BatchPersonalNameReligionedOutSchema,
  BatchPersonalNameSubdivisionInSchema,
  BatchProperNounCategorizedOutSchema,
  CorridorOutSchema,
  FeedbackLoopOutSchema,
  FirstLastNameDiasporaedOutSchema,
  FirstLastNameGenderedOutSchema,
  FirstLastNameGeoSubclassificationOutSchema,
  FirstLastNameOriginedOutSchema,
  FirstLastNamePhoneCodedOutSchema,
  FirstLastNameUSRaceEthnicityOutSchema,
  NameMatchCandidatesOutSchema,
  NameMatchedOutSchema,
  PersonalNameCastegroupOutSchema,
  PersonalNameGenderedOutSchema,
  PersonalNameGeoOutSchema,
  PersonalNameParsedOutSchema,
  PersonalNameReligionedOutSchema,
  ProperNounCategorizedOutSchema,
  RegionOutSchema,
  SoftwareVersionOutSchema,
} from '../components'

export const api2Handler = new Hono()
  .get(
    '/api2/json/anonymize/:source/:anonymized/:token',
    describeRoute({
      operationId: 'anonymize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIKeyOutSchema)) },
          },
          description: 'Anonymization of a source.',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      summary: 'Activate/deactivate anonymization for a source.',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String,
          anonymized: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/apiKeyInfo',
    describeRoute({
      operationId: 'apiKeyInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIKeyOutSchema)) },
          },
          description: 'Read API Key (uncached, i.e. DB read)',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      summary: 'Read API Key info.',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/apiServices',
    describeRoute({
      operationId: 'availableServices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIServicesOutSchema)),
            },
          },
          description: 'Available services',
        },
        '401': { description: 'Missing or incorrect token' },
      },
      summary:
        'List of classification services and usage cost in Units per classification (default is 1=ONE Unit). Some API endpoints (ex. Corridor) combine multiple classifiers.',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/apiStatus',
    describeRoute({
      operationId: 'apiStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIClassifiersStatusOutSchema)),
            },
          },
          description: 'Available classifiers and status',
        },
        '401': { description: 'Missing or incorrect token' },
      },
      summary:
        'Prints the current status of the classifiers. A classifier name in apiStatus corresponds to a service name in apiServices.',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/apiUsage',
    describeRoute({
      operationId: 'apiUsage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIPeriodUsageOutSchema)),
            },
          },
          description: 'Print current API usage.',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      security: [{ api_key: [] }],
      summary: 'Print current API usage.',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/apiUsageHistory',
    describeRoute({
      operationId: 'apiUsageHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIUsageHistoryOutSchema)),
            },
          },
          description: 'Print historical API usage (NB. new output format form v2.0.15)',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      security: [{ api_key: [] }],
      summary: 'Print historical API usage.',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/apiUsageHistoryAggregate',
    describeRoute({
      operationId: 'apiUsageHistoryAggregate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIUsageAggregatedOutSchema)),
            },
          },
          description: 'Print historical API usage.',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      security: [{ api_key: [] }],
      summary: 'Print historical API usage (in an aggregated view, by service, by day/hour/min).',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/castegroupIndianFull/:subDivisionIso31662/:personalNameFull',
    describeRoute({
      operationId: 'castegroupIndianFull',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameCastegroupOutSchema)),
            },
          },
          description: 'A castegroup-coded name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian name castegroup of a personal full name.',
      tags: ['indian'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/castegroupIndianFullBatch',
    describeRoute({
      operationId: 'castegroupIndianFullBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameCastegroupOutSchema)),
            },
          },
          description: 'A list of castegroup-coded names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian name castegroup of up to 100 personal full names. ',
      tags: ['indian'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameCandidates/:chineseSurnameLatin/:chineseGivenNameLatin',
    describeRoute({
      operationId: 'chineseNameCandidates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Identify Chinese name candidates, based on the romanized name ex. Wang Xiaoming',
      tags: ['chinese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesBatch',
    describeRoute({
      operationId: 'chineseNameCandidatesBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname), ex. Wang Xiaoming',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameCandidatesGenderBatch',
    describeRoute({
      operationId: 'chineseNameCandidatesGenderBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname) ex. Wang Xiaoming.',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameGenderCandidates/:chineseSurnameLatin/:chineseGivenNameLatin/:knownGender',
    describeRoute({
      operationId: 'chineseNameGenderCandidates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "Identify Chinese name candidates, based on the romanized name ex. Wang Xiaoming - having a known gender ('male' or 'female')",
      tags: ['chinese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chineseSurnameLatin: Schema.String,
          chineseGivenNameLatin: Schema.String,
          knownGender: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/chineseNameMatch/:chineseSurnameLatin/:chineseGivenNameLatin/:chineseName',
    describeRoute({
      operationId: 'chineseNameMatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchedOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Return a score for matching Chinese name ex. 王晓明 with a romanized name ex. Wang Xiaoming',
      tags: ['chinese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chineseSurnameLatin: Schema.String,
          chineseGivenNameLatin: Schema.String,
          chineseName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/chineseNameMatchBatch',
    describeRoute({
      operationId: 'chineseNameMatchBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname), ex. Wang Xiaoming',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/corridor/:countryIso2From/:firstNameFrom/:lastNameFrom/:countryIso2To/:firstNameTo/:lastNameTo',
    describeRoute({
      operationId: 'corridor',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CorridorOutSchema)) },
          },
          description: 'Two classified names.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 20 UNITS PER NAME COUPLE] Infer several classifications for a cross border interaction between names (ex. remit, travel, intl com)',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2From: Schema.String,
          firstNameFrom: Schema.String,
          lastNameFrom: Schema.String,
          countryIso2To: Schema.String,
          firstNameTo: Schema.String,
          lastNameTo: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/corridorBatch',
    describeRoute({
      operationId: 'corridorBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchCorridorOutSchema)),
            },
          },
          description: 'A list of classified name pairs.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 20 UNITS PER NAME PAIR] Infer several classifications for up to 100 cross border interaction between names (ex. remit, travel, intl com)',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchCorridorInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/country/:personalNameFull',
    describeRoute({
      operationId: 'country',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameGeoOutSchema)),
            },
          },
          description: 'A origined name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely country of residence of a personal full name, or one surname. Assumes names as they are in the country of residence OR the country of origin.',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ personalNameFull: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/countryBatch',
    describeRoute({
      operationId: 'countryBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameGeoOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely country of residence of up to 100 personal full names, or surnames. Assumes names as they are in the country of residence OR the country of origin.',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/diaspora/:countryIso2/:firstName/:lastName',
    describeRoute({
      operationId: 'diaspora',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameDiasporaedOutSchema)),
            },
          },
          description: 'A diaspora / ethnicity for given name and geography.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 20 UNITS PER NAME] Infer the likely ethnicity/diaspora of a personal name, given a country of residence ISO2 code (ex. US, CA, AU, NZ etc.)',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/diasporaBatch',
    describeRoute({
      operationId: 'diasporaBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNameDiasporaedOutSchema)),
            },
          },
          description: 'A list of diaspora / ethnicity given a name and residency.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 20 UNITS PER NAME] Infer the likely ethnicity/diaspora of up to 100 personal names, given a country of residence ISO2 code (ex. US, CA, AU, NZ etc.)',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName',
    describeRoute({
      operationId: 'gender',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "Infer the likely gender of a just a fiven name, assuming default 'US' local context. Please use preferably full names and local geographic context for better accuracy.",
      tags: ['personal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ firstName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/gender/:firstName/:lastName',
    describeRoute({
      operationId: 'gender_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a name.',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderBatch',
    describeRoute({
      operationId: 'genderBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely gender of up to 100 names, detecting automatically the cultural context.',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseName/:chineseName',
    describeRoute({
      operationId: 'genderChineseName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a Chinese full name ex. 王晓明',
      tags: ['chinese'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNameBatch',
    describeRoute({
      operationId: 'genderChineseNameBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of up to 100 full names ex. 王晓明',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderChineseNamePinyin/:chineseSurnameLatin/:chineseGivenNameLatin',
    describeRoute({
      operationId: 'genderChineseNamePinyin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a Chinese name in LATIN (Pinyin).',
      tags: ['chinese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderChineseNamePinyinBatch',
    describeRoute({
      operationId: 'genderChineseNamePinyinBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of up to 100 Chinese names in LATIN (Pinyin).',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFull/:fullName',
    describeRoute({
      operationId: 'genderFull',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a full name, ex. John H. Smith',
      tags: ['personal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fullName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullBatch',
    describeRoute({
      operationId: 'genderFullBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely gender of up to 100 full names, detecting automatically the cultural context.',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderFullGeo/:fullName/:countryIso2',
    describeRoute({
      operationId: 'genderFullGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a full name, given a local context (ISO2 country code).',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fullName: Schema.String, countryIso2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderFullGeoBatch',
    describeRoute({
      operationId: 'genderFullGeoBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely gender of up to 100 full names, with a given cultural context (country ISO2 code).',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderGeo/:firstName/:lastName/:countryIso2',
    describeRoute({
      operationId: 'genderGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a name, given a local context (ISO2 country code).',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderGeoBatch',
    describeRoute({
      operationId: 'genderGeoBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely gender of up to 100 names, each given a local context (ISO2 country code).',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseName/:japaneseSurname/:japaneseGivenName',
    describeRoute({
      operationId: 'genderJapaneseNamePinyin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a Japanese name in LATIN (Pinyin).',
      tags: ['japanese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ japaneseSurname: Schema.String, japaneseGivenName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameBatch',
    describeRoute({
      operationId: 'genderJapaneseNamePinyinBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of up to 100 Japanese names in LATIN (Pinyin).',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/genderJapaneseNameFull/:japaneseName',
    describeRoute({
      operationId: 'genderJapaneseNameFull',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema)),
            },
          },
          description: 'A genderized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of a Japanese full name ex. 王晓明',
      tags: ['japanese'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/genderJapaneseNameFullBatch',
    describeRoute({
      operationId: 'genderJapaneseNameFullBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Infer the likely gender of up to 100 full names',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameGenderKanjiCandidatesBatch',
    describeRoute({
      operationId: 'japaneseNameGenderKanjiCandidatesBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name (firstName = japaneseGivenName; lastName=japaneseSurname) with KNOWN gender, ex. Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin',
    describeRoute({
      operationId: 'japaneseNameKanjiCandidates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name ex. Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameKanjiCandidates/:japaneseSurnameLatin/:japaneseGivenNameLatin/:knownGender',
    describeRoute({
      operationId: 'japaneseNameKanjiCandidates_1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name ex. Yamamoto Sanae - and a known gender.',
      tags: ['japanese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          knownGender: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameKanjiCandidatesBatch',
    describeRoute({
      operationId: 'japaneseNameKanjiCandidatesBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name (firstName = japaneseGivenName; lastName=japaneseSurname), ex. Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameLatinCandidates/:japaneseSurnameKanji/:japaneseGivenNameKanji',
    describeRoute({
      operationId: 'japaneseNameLatinCandidates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Romanize japanese name, based on the name in Kanji.',
      tags: ['japanese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameKanji: Schema.String,
          japaneseGivenNameKanji: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameLatinCandidatesBatch',
    describeRoute({
      operationId: 'japaneseNameLatinCandidatesBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary: 'Romanize japanese names, based on the name in KANJI',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatch/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    describeRoute({
      operationId: 'japaneseNameMatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NameMatchedOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Return a score for matching Japanese name in KANJI ex. 山本 早苗 with a romanized name ex. Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          japaneseName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/japaneseNameMatchBatch',
    describeRoute({
      operationId: 'japaneseNameMatchBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchNameMatchedOutSchema)),
            },
          },
          description: 'A list of matched names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Return a score for matching a list of Japanese names in KANJI ex. 山本 早苗 with romanized names ex. Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/japaneseNameMatchFeedbackLoop/:japaneseSurnameLatin/:japaneseGivenNameLatin/:japaneseName',
    describeRoute({
      operationId: 'japaneseNameMatchFeedbackLoop',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackLoopOutSchema)),
            },
          },
          description: 'A romanized name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[CREDITS 1 UNIT] Feedback loop to better perform matching Japanese name in KANJI ex. 山本 早苗 with a romanized name ex. Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          japaneseName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/learnable/:source/:learnable/:token',
    describeRoute({
      operationId: 'learnable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIKeyOutSchema)) },
          },
          description: 'Set learning from source.',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      summary: 'Activate/deactivate learning from a source.',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String,
          learnable: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameType/:properNoun',
    describeRoute({
      operationId: 'nameType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProperNounCategorizedOutSchema)),
            },
          },
          description: 'A typed name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely type of a proper noun (personal name, brand name, place name etc.)',
      tags: ['general'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ properNoun: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/nameTypeBatch',
    describeRoute({
      operationId: 'nameTypeBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchProperNounCategorizedOutSchema)),
            },
          },
          description: 'A list of commonTypeized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely common type of up to 100 proper nouns (personal name, brand name, place name etc.)',
      tags: ['general'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/nameTypeGeo/:properNoun/:countryIso2',
    describeRoute({
      operationId: 'nameTypeGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProperNounCategorizedOutSchema)),
            },
          },
          description: 'A typed name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely type of a proper noun (personal name, brand name, place name etc.)',
      tags: ['general'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ properNoun: Schema.String, countryIso2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/nameTypeGeoBatch',
    describeRoute({
      operationId: 'nameTypeGeoBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchProperNounCategorizedOutSchema)),
            },
          },
          description: 'A list of commonTypeized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely common type of up to 100 proper nouns (personal name, brand name, place name etc.)',
      tags: ['general'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/origin/:firstName/:lastName',
    describeRoute({
      operationId: 'origin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameOriginedOutSchema)),
            },
          },
          description: 'A origined name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer the likely country of origin of a personal name. Assumes names as they are in the country of origin. For US, CA, AU, NZ and other melting-pots : use 'diaspora' instead.",
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/originBatch',
    describeRoute({
      operationId: 'originBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNameOriginedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely country of origin of up to 100 names, detecting automatically the cultural context.',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseChineseName/:chineseName',
    describeRoute({
      operationId: 'parseChineseName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema)),
            },
          },
          description: 'A origined name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. 王晓明 -> 王(surname) 晓明(given name)',
      tags: ['chinese'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseChineseNameBatch',
    describeRoute({
      operationId: 'parseChineseNameBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema)),
            },
          },
          description: 'A list of parsed names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. 王晓明 -> 王(surname) 晓明(given name).',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseJapaneseName/:japaneseName',
    describeRoute({
      operationId: 'parseJapaneseName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema)),
            },
          },
          description: 'A origined name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. 山本 早苗 or Yamamoto Sanae',
      tags: ['japanese'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseJapaneseNameBatch',
    describeRoute({
      operationId: 'parseJapaneseNameBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema)),
            },
          },
          description: 'A list of parsed names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. 山本 早苗 or Yamamoto Sanae ',
      tags: ['japanese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull',
    describeRoute({
      operationId: 'parseName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema)),
            },
          },
          description: 'A origined name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. ',
      tags: ['personal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ nameFull: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/parseName/:nameFull/:countryIso2',
    describeRoute({
      operationId: 'parseNameGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema)),
            },
          },
          description: 'A origined name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. For better accuracy, provide a geographic context.',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ nameFull: Schema.String, countryIso2: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseNameBatch',
    describeRoute({
      operationId: 'parseNameBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema)),
            },
          },
          description: 'A list of parsed names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John.',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/parseNameGeoBatch',
    describeRoute({
      operationId: 'parseNameGeoBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema)),
            },
          },
          description: 'A list of parsed names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. Giving a local context improves precision. ',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCode/:firstName/:lastName/:phoneNumber',
    describeRoute({
      operationId: 'phoneCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema)),
            },
          },
          description: 'A name with country and phone code.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, given a personal name and formatted / unformatted phone number.',
      tags: ['social'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeBatch',
    describeRoute({
      operationId: 'phoneCodeBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNamePhoneCodedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, of up to 100 personal names, detecting automatically the local context given a name and formatted / unformatted phone number.',
      tags: ['social'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeo/:firstName/:lastName/:phoneNumber/:countryIso2',
    describeRoute({
      operationId: 'phoneCodeGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema)),
            },
          },
          description: 'A name with country and phone code.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely phone prefix, given a personal name and formatted / unformatted phone number, with a local context (ISO2 country of residence).',
      tags: ['social'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/phoneCodeGeoBatch',
    describeRoute({
      operationId: 'phoneCodeGeoBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchFirstLastNamePhoneCodedOutSchema)),
            },
          },
          description: 'A list of genderized names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, of up to 100 personal names, with a local context (ISO2 country of residence).',
      tags: ['social'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/phoneCodeGeoFeedbackLoop/:firstName/:lastName/:phoneNumber/:phoneNumberE164/:countryIso2',
    describeRoute({
      operationId: 'phoneCodeGeoFeedbackLoop',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema)),
            },
          },
          description: 'A name with country and phone code.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[CREDITS 1 UNIT] Feedback loop to better infer the likely phone prefix, given a personal name and formatted / unformatted phone number, with a local context (ISO2 country of residence).',
      tags: ['social'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
          phoneNumberE164: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/pinyinChineseName/:chineseName',
    describeRoute({
      operationId: 'pinyinChineseName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema)),
            },
          },
          description: 'A pinyin name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Romanize the Chinese name to Pinyin, ex. 王晓明 -> Wang (surname) Xiaoming (given name)',
      tags: ['chinese'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/pinyinChineseNameBatch',
    describeRoute({
      operationId: 'pinyinChineseNameBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema)),
            },
          },
          description: 'A list of Pinyin names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        'Romanize a list of Chinese name to Pinyin, ex. 王晓明 -> Wang (surname) Xiaoming (given name).',
      tags: ['chinese'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/regions',
    describeRoute({
      operationId: 'regions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionOutSchema)) },
          },
          description: 'List of countries and regions.',
        },
        '401': { description: 'Missing or incorrect API Key' },
      },
      summary: 'Print basic source statistics.',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/religionFull/:countryIso2/:subDivisionIso31662/:personalNameFull',
    describeRoute({
      operationId: 'religionFull',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameReligionedOutSchema)),
            },
          },
          description: 'A religion-coded name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of a personal full name. NB: only for INDIA (as of current version).',
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          subDivisionIso31662: Schema.String,
          personalNameFull: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionFullBatch',
    describeRoute({
      operationId: 'religionFullBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameReligionedOutSchema)),
            },
          },
          description: 'A list of religion-coded names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of up to 100 personal full names. NB: only for India as of currently.',
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameGeoSubdivisionInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/religionIndianFull/:subDivisionIso31662/:personalNameFull',
    describeRoute({
      operationId: 'religion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonalNameReligionedOutSchema)),
            },
          },
          description: 'A religion-coded name.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of a personal Indian full name, provided the Indian state or Union territory (NB/ this can be inferred using the subclassification endpoint).',
      tags: ['indian'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/religionIndianFullBatch',
    describeRoute({
      operationId: 'religionIndianFullBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchPersonalNameReligionedOutSchema)),
            },
          },
          description: 'A list of religion-coded names.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely religion of up to 100 personal full Indian names, provided the subclassification at State or Union territory level (NB/ can be inferred using the subclassification endpoint).',
      tags: ['indian'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/softwareVersion',
    describeRoute({
      operationId: 'softwareVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SoftwareVersionOutSchema)),
            },
          },
          description: 'The current software version',
        },
        '401': { description: 'Missing or incorrect token' },
      },
      summary: 'Get the current software version',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/subclassification/:countryIso2/:firstName/:lastName',
    describeRoute({
      operationId: 'subclassification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(FirstLastNameGeoSubclassificationOutSchema),
              ),
            },
          },
          description: 'A classified name at a sub-country level.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer the likely origin of a name at a country subclassification level (state or regeion). Initially, this is only supported for India (ISO2 code 'IN').",
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationBatch',
    describeRoute({
      operationId: 'subclassificationBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchFirstLastNameGeoSubclassificationOutSchema),
              ),
            },
          },
          description: 'A list of classified names at a sub-country level.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer the likely origin of a list of up to 100 names at a country subclassification level (state or regeion). Initially, this is only supported for India (ISO2 code 'IN').",
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/subclassificationIndian/:firstName/:lastName',
    describeRoute({
      operationId: 'subclassificationIndian',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(FirstLastNameGeoSubclassificationOutSchema),
              ),
            },
          },
          description: 'A classified name at a sub-country level.',
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian state of Union territory according to ISO 3166-2:IN based on the name.',
      tags: ['indian'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/subclassificationIndianBatch',
    describeRoute({
      operationId: 'subclassificationIndianBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchFirstLastNameGeoSubclassificationOutSchema),
              ),
            },
          },
          description: 'A list of classified names at a subcountry level.',
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        '[USES 10 UNITS PER NAME] Infer the likely Indian state of Union territory according to ISO 3166-2:IN based on a list of up to 100 names.',
      tags: ['indian'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/taxonomyClasses/:classifierName',
    describeRoute({
      operationId: 'taxonomyClasses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIClassifierTaxonomyOutSchema)),
            },
          },
          description: 'Available plans',
        },
        '401': { description: 'Missing or incorrect token' },
      },
      summary: 'Print the taxonomy classes valid for the given classifier.',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ classifierName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicity/:firstName/:lastName',
    describeRoute({
      operationId: 'usRaceEthnicity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameUSRaceEthnicityOutSchema)),
            },
          },
          description:
            "a US resident's likely race/ethnicity : W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer a US resident's likely race/ethnicity according to US Census taxonomy W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usRaceEthnicityBatch',
    describeRoute({
      operationId: 'usRaceEthnicityBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchFirstLastNameUSRaceEthnicityOutSchema),
              ),
            },
          },
          description:
            "A list of US resident's likely race/ethnicity. W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer up-to 100 US resident's likely race/ethnicity according to US Census taxonomy. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api2/json/usRaceEthnicityZIP5/:firstName/:lastName/:zip5Code',
    describeRoute({
      operationId: 'usRaceEthnicityZIP5',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FirstLastNameUSRaceEthnicityOutSchema)),
            },
          },
          description:
            "a US resident's likely race/ethnicity : W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
        },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer a US resident's likely race/ethnicity according to US Census taxonomy, using (optional) ZIP5 code info. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      tags: ['personal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          zip5Code: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api2/json/usZipRaceEthnicityBatch',
    describeRoute({
      operationId: 'usZipRaceEthnicityBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchFirstLastNameUSRaceEthnicityOutSchema),
              ),
            },
          },
          description:
            "A list of US resident's likely race/ethnicity. W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
        },
        '400': { description: 'Bad request (ex. too many names)' },
        '401': { description: 'Missing or incorrect API Key' },
        '403': { description: 'Email not Verified, or API Limit Reached, or API Key Disabled' },
      },
      security: [{ api_key: [] }],
      summary:
        "[USES 10 UNITS PER NAME] Infer up-to 100 US resident's likely race/ethnicity according to US Census taxonomy, with (optional) ZIP code. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
      tags: ['personal'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchFirstLastNameGeoZippedInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
