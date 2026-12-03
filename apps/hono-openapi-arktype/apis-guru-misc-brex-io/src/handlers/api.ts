import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/company/announcement/:id',
    describeRoute({
      description: 'Request full announcement data identified by announcement id',
      operationId: 'CompanyAnnouncement',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'countryCode?': 'string',
                    'id?': 'string',
                    'registrationNumber?': 'string',
                    'structured?': 'string',
                    'text?': 'string',
                    'time?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                    'type?': 'string',
                  }),
                ).array(),
              ),
            },
          },
          description: 'List of announcements',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves announcement data',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/deepsearch/isin',
    describeRoute({
      description:
        'Lookup stock exchange listings identified by an ISIN (International Securities Identification Number) number. Search is forwarded to a provider.',
      operationId: 'CompanyDeepsearchISIN',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'isin?': 'string',
                    'listings?': type(
                      type({
                        'additionalSecurityType?': 'string',
                        'exchCode?': 'string',
                        'identifier?': 'string',
                        'marketSector?': 'string',
                        'name?': 'string',
                        'securityDescription?': 'string',
                        'securityType?': 'string',
                        'shareClassId?': 'string',
                        'stockId?': 'string',
                        'symbol?': 'string',
                      }),
                    ).array(),
                    'validIsin?': 'boolean',
                  }),
                ).array(),
              ),
            },
          },
          description: 'Result of a lookup by ISIN number',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of stock exchange listings',
      tags: ['v1-company'],
    }),
    validator(
      'form',
      type({
        'isin?': type('string').describe(
          'A list of ISIN numbers seperated by comma (maximum) is 100',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/lei/:number',
    describeRoute({
      description:
        'Lookup companies identified by a LEI (Legal Entity Identifier) number. Search is forwarded to a provider.',
      operationId: 'CompanyDeepsearchLEI',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'company?': type({
                    'address?': 'string[]',
                    country: 'string',
                    'dateOfIncorporation?': 'string',
                    'extraData?': type({}),
                    'formattedAddress?': 'string[]',
                    id: 'string',
                    'legalForm?': 'string',
                    'managingDirectors?': 'string[]',
                    name: 'string',
                    registrationNumber: 'string',
                    'requestTime?': 'number.integer',
                    'secretaries?': 'string[]',
                    'sicNaceCodes?': 'string[]',
                    'status?': 'string',
                  }),
                  'current_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'isins?': 'string[]',
                  'last_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'lei?': 'string',
                  'next_page?': 'string',
                  'total_num_isins?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'validLei?': 'boolean',
                }),
              ),
            },
          },
          description: 'Result of a lookup by LEI number',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of companies',
      tags: ['v1-company'],
    }),
    validator('param', type({ number: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/name/:country/:name',
    describeRoute({
      description:
        'Search for companies with a certain name. Search is forwarded to the respective business register of the country.',
      operationId: 'CompanyDeepsearchName',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1company~1search~1name~1{country}~1{name}/get/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of companies from the official business register',
      tags: ['v1-company'],
    }),
    validator('param', type({ country: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    describeRoute({
      description:
        'Search for companies with a certain register number. Search is forwarded to the respective business register of the country.',
      operationId: 'CompanyDeepsearchNumber',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1company~1search~1name~1{country}~1{name}/get/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of companies from the official business register',
      tags: ['v1-company'],
    }),
    validator('param', type({ country: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/monitoring/changeTypes',
    describeRoute({
      description: 'Get current list of available ChangeTypes to subscribe to',
      operationId: 'CompanyMonitorChangeTypesList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'List of ChangeTypes',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Get available ChangeTypes',
      tags: ['v1-company'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/monitoring/list',
    describeRoute({
      description: 'Query list of all registered monitors for logged in user',
      operationId: 'CompanyMonitorList',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1company~1notification~1list~1{id}/get/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of registered monitors',
      tags: ['v1-company'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/monitoring/list/:id',
    describeRoute({
      description:
        'Query status of registered monitors for a specific company identified by a company id',
      operationId: 'CompanyMonitorId',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1company~1notification~1list~1{id}/get/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Get monitor status for specific company id',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    describeRoute({
      description:
        'Add a company to your perpetual monitoring list and register a callback URL to get monitoring alerts.',
      operationId: 'CompanyMonitorRegister',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1company~1notification~1register~1{id}/post/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Register a Company for monitoring',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'form',
      type({
        callbackUrl: type('string').describe('Callback URL'),
        changeType: type('string').describe('ChangeType to monitor'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/unregister/:id',
    describeRoute({
      description:
        'Deactivate a previously registered company monitor identified by the notifier id',
      operationId: 'CompanyMonitorUnregister',
      responses: {
        '200': { description: 'Empty response body' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Deactivates an active notification',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/notification/list',
    describeRoute({
      description: 'Query list of registered callback URLs for logged in user',
      operationId: 'CompanyNotificationList',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1company~1notification~1list~1{id}/get/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of registered notifications',
      tags: ['v1-company'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/notification/list/:id',
    describeRoute({
      description:
        'Query list of registered notifications for a specific company identified by a company id',
      operationId: 'CompanyNotificationId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'callbackCount?':
                      'number.integer >= -2147483648 & number.integer <= 2147483647',
                    'callbackUrl?': 'string',
                    'created?':
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    'monitorStatus?': 'string',
                    'notificationId?': 'string',
                    'subjectId?': 'string',
                  }),
                ).array(),
              ),
            },
          },
          description: 'List of monitor webhooks',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of registered notifications',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/register/:id',
    describeRoute({
      description: 'Register a new callback URL to get notifications about companies.',
      operationId: 'CompanyNotificationRegister',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ monitorStatus: 'string', notificationId: 'string' })),
            },
          },
          description: 'Successful webhook registration response',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Creates a new notification',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    validator('form', type({ callbackUrl: type('string').describe('Callback URL') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    describeRoute({
      description:
        'Deactivate a previously registered company monitor identified by the notifier id',
      operationId: 'CompanyNotificationUnregister',
      responses: {
        '200': { description: 'Empty response body' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Unregister a company from Monitoring',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    describeRoute({
      description: 'KYC API company index lookup for companies with a certain name in a country.',
      operationId: 'CompanySearchName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'address?': 'string[]',
                    'country?': 'string',
                    'dateOfIncorporation?': 'string',
                    'extraData?': type({}),
                    'formattedAddress?': 'string[]',
                    'id?': 'string',
                    'legalForm?': 'string',
                    'managingDirectors?': 'string[]',
                    'name?': 'string',
                    'registrationNumber?': 'string',
                    'requestTime?': 'number.integer',
                    'secretaries?': 'string[]',
                    'sicNaceCodes?': 'string[]',
                    'status?': 'string',
                  }),
                ).array(),
              ),
            },
          },
          description: 'List of companies',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of companies from the KYC API company index',
      tags: ['v1-company'],
    }),
    validator('param', type({ country: 'string', name: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/number/:country/:number',
    describeRoute({
      description:
        'KYC API company index lookup for companies with a certain register number in a country.',
      operationId: 'CompanySearchNumber',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1company~1search~1name~1{country}~1{name}/get/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of companies from the KYC API company index',
      tags: ['v1-company'],
    }),
    validator('param', type({ country: 'string', number: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/search/:country',
    describeRoute({
      description:
        'KYC API company index lookup by country and mixed parameters. This function requires a country code then a mixture of name',
      operationId: 'CompanyAlternativeSearch',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1company~1search~1name~1{country}~1{name}/get/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of companies from the KYC API company index',
      tags: ['v1-company'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'address?': type('string').describe('Company address (or address partial)'),
        'name?': type('string').describe('Company name'),
        'number?': type('string').describe('Company registration number'),
        'phone?': type('string').describe('Company contact phone number'),
        'url?': type('string').describe('Company url'),
        'vat?': type('string').describe('Company VAT number'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/announcements',
    describeRoute({
      description:
        'Search announcements filed to the business register from a company identified by an id',
      operationId: 'CompanyIdAnnouncements',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1company~1announcement~1{id}/get/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves company announcements',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/super/:country',
    describeRoute({
      description: 'Request company superdata identified by company id',
      operationId: 'CompanyIdSuper',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1company~1search~1name~1{country}~1{name}/get/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves structured data extracted from a company document',
      tags: ['v1-company'],
    }),
    validator('param', type({ id: 'string', country: 'string' })),
    validator('query', type({ 'lang?': "'' | 'OG' | 'EN'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/:dataset',
    describeRoute({
      description:
        'Get company details by id. The level of details is defined by the dataset parameter',
      operationId: 'CompanyIdDataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1api~1v1~1company~1deepsearch~1lei~1{number}/get/responses/200/content/application~1json/schema/properties/company',
              },
            },
          },
          description: '',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves company details',
      tags: ['v1-company'],
    }),
    validator(
      'param',
      type({ id: 'string', dataset: "'' | 'mini' | 'master' | 'full' | 'refresh'" }),
    ),
    validator(
      'query',
      type({
        'check_stock_listing?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'lang?': "'' | 'EN' | 'ES' | 'FR'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/basic-check',
    describeRoute({
      description: 'Performs a basic verification check of a given EIN tax number.',
      operationId: 'EinVerificationBasic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  confidence_score: 'string',
                  confidence_score_explanation: 'string',
                  dba_score: 'string',
                  dba_score_explanation: 'string',
                  ein: 'string',
                  irs_score: 'string',
                  irs_score_explanation: 'string',
                  timestamp: 'number',
                  validationStatus: 'boolean',
                }),
              ),
            },
          },
          description: 'Result of a basic EIN number verification',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Verifies an EIN number',
      tags: ['v1-ein-verification'],
    }),
    validator('query', type({ ein: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    describeRoute({
      description:
        'Comprehensive verification of a given EIN number. Additionally to the basic verification it will lookup company details',
      operationId: 'EinVerificationComprehensive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ein: 'string',
                  matched_ein_companies:
                    Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
                  timestamp: 'number',
                  validationStatus: 'boolean',
                }),
              ),
            },
          },
          description: 'Result of a comprehensive EIN number verification',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Verifies EIN number and retrieves company data',
      tags: ['v1-ein-verification'],
    }),
    validator('query', type({ ein: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/lookup',
    describeRoute({
      description: 'Lookup EIN number for a company by its company name',
      operationId: 'EinVerificationLookup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'matched_ein_companies?': type(
                    type({
                      'address?': 'string[]',
                      'company_score?': 'number',
                      'company_score_explanation?': 'string',
                      'confidence_score?': 'number',
                      'confidence_score_explanation?': 'string',
                      'dba_score?': 'string',
                      'dba_score_explanation?': 'string',
                      'ein?': 'string',
                      'formattedAddress?': 'string[]',
                      'irs_score?': 'string',
                      'irs_score_explanation?': 'string',
                      'name?': 'string',
                      'provided_status?': 'string',
                      'provided_status_explanation?': 'string',
                    }),
                  ).array(),
                  searchterm_name: 'string',
                  searchterm_state: 'string',
                  searchterm_zip: 'string',
                  tight_search: 'boolean',
                  timestamp: 'number',
                }),
              ),
            },
          },
          description: 'Result of a EIN reverse lookup',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of EIN numbers',
      tags: ['v1-ein-verification'],
    }),
    validator(
      'query',
      type({
        name: 'string',
        'state?': 'string',
        'zip?': 'string',
        'tight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/iban-verification/check-iban',
    describeRoute({
      description: 'Basic verification of an IBAN number validating its structure',
      operationId: 'IbanBasic',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ valid: 'boolean' })) } },
          description: 'Denotes validity of checked IBAN',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Checks validity of an IBAN number',
      tags: ['v1-iban-verification'],
    }),
    validator('form', type({ ibanNumber: type('string').describe('IBAN number to validate') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/iban-verification/comprehensive-check-iban',
    describeRoute({
      description:
        'Comprehensive verification of IBAN number using a service provider for verification',
      operationId: 'IbanComprehensive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1api~1v1~1iban-verification~1check-iban/post/responses/200/content/application~1json/schema',
              },
            },
          },
          description: 'Denotes validity of checked IBAN and provides comprehensive information',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Checks validity of an IBAN number',
      tags: ['v1-iban-verification'],
    }),
    validator('form', type({ ibanNumber: type('string').describe('IBAN number to validate') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nif-verification/basic-check/:country',
    describeRoute({
      description:
        'Performs a basic verification check of a given NIF tax number against NIF.com. Optional parameters may be added to improve calculation of confidence score.',
      operationId: 'NifBasic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'companyName?': 'string',
                  confidenceScore: 'number',
                  nifNumber: 'number',
                  validationStatus: 'boolean',
                }),
              ),
            },
          },
          description: 'Result of a basic NIF verification',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Verifies a NIF number',
      tags: ['v1-nif-verification'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'companyAddress?': type('string').describe('company address lines'),
        'companyName?': type('string').describe('Company name'),
        nifNumber: type('string').describe('NIF number to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nif-verification/comprehensive-check/:country',
    describeRoute({
      description:
        'Comprehensive verification of given portuguese NIF number against NIF.com. Optional parameters may help to build a better confidence score. Additional company data will be provided.',
      operationId: 'NifComprehensive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'activity?': type({}),
                  'address?': 'string',
                  'capital?': 'number',
                  'companyName?': 'string',
                  confidenceScore: 'number',
                  'currency?': 'string',
                  'email?': 'string',
                  'fax?': 'string',
                  'geo?': 'string',
                  'legalType?': 'string',
                  nifNumber: 'number',
                  'phone?': 'string',
                  'status?': type({}),
                  validationStatus: 'boolean',
                  'website?': 'string',
                }),
              ),
            },
          },
          description: 'Result of a comprehensive NIF verification',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Verifies a NIF number and retrieves company data',
      tags: ['v1-nif-verification'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'companyAddress?': type('string').describe('company address lines'),
        'companyName?': type('string').describe('Company name'),
        nifNumber: type('string').describe('NIF number to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pepsanction/monitor/list',
    describeRoute({
      description: 'Retrieve a list of all active Pep Sanction Report monitors for this account',
      operationId: 'PepMonitorList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'active?': 'boolean',
                    'caseId?': 'string',
                    'created?':
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    'identifier?': 'string',
                    'structured?': 'string',
                    'updated?': 'string',
                    'webhook?': 'string',
                  }),
                ).array(),
              ),
            },
          },
          description: 'View Pep Sanction Report monitors',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a list of monitor entries',
      tags: ['v1-pepsanction'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    describeRoute({
      description: 'Unregister a previously created Pep Sanction Report Monitor',
      operationId: 'PepMonitorUnregister',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1pepsanction~1monitor~1update~1{id}/post/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Deactive a pep sanction monitor',
      tags: ['v1-pepsanction'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    describeRoute({
      description: 'Update the webhook URL of an active Pep Sanction Report Monitor',
      operationId: 'PepMonitorUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'active?': 'boolean',
                  'caseId?': 'string',
                  'created?':
                    Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  'identifier?': 'string',
                  'structured?': 'string',
                  'updated?': 'string',
                  'webhook?': 'string',
                }),
              ),
            },
          },
          description: 'View a monitor for a Pep Sanction Report',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Update details of active Pep Sanction monitor',
      tags: ['v1-pepsanction'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'form',
      type({
        'Webhook?': type('string').describe(
          'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/order/:type/:search',
    describeRoute({
      description:
        'Order a new Pep Sanction Check by providing either a business or person name with some additional optional parameters.',
      operationId: 'PepOrder',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1product~1availability~1{sku}~1{subjectId}/get/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Orders a new Pep Sanction Check Report',
      tags: ['v1-pepsanction'],
    }),
    validator('param', type({ type: "'' | 'B' | 'P'", search: 'string' })),
    validator(
      'form',
      type({
        'Aliases?': type('string').describe(
          'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
        ),
        'Country?': type('string').describe(
          'Optional name of Country to assist in identifying matches based upon location/geography.',
        ),
        'DOB?': type('string').describe(
          'Optional parameter for date of birth name when doing a person search',
        ),
        'FamilyName?': type('string').describe(
          'Optional parameter for last name when doing a person search',
        ),
        'Filters?': type('string').describe(
          'Optional parameter for restricting search when doing a person search (seperated by commas)',
        ),
        'GivenName?': type('string').describe(
          'Optional parameter for first name when doing a person search',
        ),
        'LEI?': type('string').describe(
          'Optional Legal Entity Identifier for additional business identifier verification.',
        ),
        'Locale?': type('string').describe(
          'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
        ),
        'Medialists?': type('string').describe(
          'Optional parameter for selecting only specific media lists. By default all lists are queried',
        ),
        'MiddleName?': type('string').describe(
          'Optional parameter for middle name when doing a person search',
        ),
        'Monitoring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If this Pep Sanction Check should be continuesly monitored.'),
        'Peplists?': type('string').describe(
          'Optional parameter for selecting only specific pep lists. By default all lists are queried',
        ),
        'Region?': type('string').describe(
          'Optional name of Region or State to assist in identifying matches based upon location/geography.',
        ),
        'SmartMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional parameter for enabling SmartMatch to retrieve more results'),
        'Watchlists?': type('string').describe(
          'Optional parameter for selecting only specific watch lists. By default all lists are queried',
        ),
        'Webhook?': type('string').describe(
          'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pepsanction/retrieve/:id',
    describeRoute({
      description:
        'Retrieve a completed Pep Sanction check structured or in pdf depending on given accept header',
      operationId: 'PepRetrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  listsChecked: 'string',
                  'results?': type({
                    'Excerpts?': 'string',
                    'ResultsURL?': 'string',
                    'SearchType?': 'string',
                    'SourceAgency?': 'string',
                    'SourceEntity?': 'string',
                    'SourceID?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'SourceName?': 'string',
                    'SourceType?': 'string',
                  }),
                  search: 'string',
                  status: 'string',
                  timestamp:
                    Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  type: 'string',
                }),
              ),
            },
          },
          description: 'Result of a PEP and sanctions list check',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a json or pdf report',
      tags: ['v1-pepsanction'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'accept?': "'application/json' | 'application/pdf'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/availability/:sku/:subjectId',
    describeRoute({
      description:
        'Check availability and valid options for a particular product for a particular company identfied by its id',
      operationId: 'ProductAvailability',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  availability: 'string',
                  category: 'string',
                  countryCode: 'string',
                  description: 'string',
                  hasOptions: 'boolean',
                  options: 'string[]',
                  price: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  provider: 'string',
                  sku: 'string',
                  type: 'string',
                }),
              ),
            },
          },
          description: 'Product details',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves a document availability result',
      tags: ['v1-product'],
    }),
    validator('param', type({ sku: 'string', subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/catalog/:country',
    describeRoute({
      description:
        'Returns a catalog of purchasable products available with some metadata for a particular country',
      operationId: 'ProductCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'countryCode?': 'string',
                  'description?': 'string',
                  'form?': 'string',
                  'method?': 'string',
                  'name?': 'string',
                  'price?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  'sku?': 'string',
                  url: 'string',
                }),
              ),
            },
          },
          description: 'Product with details like URI to purchase it',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a catalog of products',
      tags: ['v1-product'],
    }),
    validator('param', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    describeRoute({
      description:
        'Queries and returns all metadata associated with a notifier identified by its notifer id',
      operationId: 'ProductNotifier',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1product~1notifier~1{orderId}~1{type}~1{uri}/post/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns metadata for a notifier',
      tags: ['v1-product'],
    }),
    validator('param', type({ notifierId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    describeRoute({
      description:
        'Create a notifier for a particular order. Parameters can be supplied in the path',
      operationId: 'ProductNotifierCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  callback: 'string',
                  'identity?': 'string',
                  lastCallTime:
                    Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  lastResponseCode: 'number.integer',
                  notifierType: 'string',
                  productOrderIdentity: 'string',
                }),
              ),
            },
          },
          description: 'Details of configured product order notification',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Creates a notifier for an order',
      tags: ['v1-product'],
    }),
    validator('param', type({ orderId: 'string', type: 'string', uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/concierge',
    describeRoute({
      description: 'Place an order for a concierge product',
      operationId: 'ProductOrderConcierge',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1product~1order~1{sku}~1{subjectId}/post/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Places a concierge order',
      tags: ['v1-product'],
    }),
    validator(
      'form',
      type({
        'companyName?': type('string').describe(
          'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
        ),
        'contactEmail?': type('string').describe(
          'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
        ),
        'contactPhone?': type('string').describe(
          'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
        ),
        'costConfirmation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If the concierge cost should require additional confirmation if a threshold is reached (configured on your plan)',
          ),
        'country?': type('string').describe('Two letter ISO code of the country of the company'),
        'financialData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If you want financial data of the company to be retrieved'),
        'historicInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If you want historical data of the company to be retrieved'),
        'informationRequirements?': type('string').describe(
          'Requirements on what document or information should be provided. Please be very precise',
        ),
        'locationInvestigation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If the companies residency should be investigated'),
        'priority?': type('string').describe('Priority of order: standard/express are allowed'),
        'registerData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If you want register data of the company to be retrieved'),
        'registerNumber?': type('string').describe(
          'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
        ),
        'subjectId?': type('string').describe(
          'Kompanyid of the company you want to place the order for',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/ubo',
    describeRoute({
      description: 'Place an order for a UBO (ultimate beneficial owner) discovery report',
      operationId: 'ProductOrderUbo',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1product~1order~1{sku}~1{subjectId}/post/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Places a UBO order',
      tags: ['v1-product'],
    }),
    validator(
      'form',
      type({
        'callbackUrl?': type('string').describe(
          'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
        ),
        'credits?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Specify a maximum amount of credits which should be used. To disable use -1'),
        'includeDocs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Include purchase of register document to ubo report'),
        'levels?': type('string').describe('Define a threshold for different levels of crawling'),
        'strategy?': type('string').describe(
          'Choose a matching strategy. Available options (FULL,LEVELS)',
        ),
        subjectId: type('string').describe(
          'KYC API Id (32 byte hexid) of the company you want to place the order for',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:option/:subjectId',
    describeRoute({
      description:
        'Place an order for a particular product identified by its SKU with a particular option for a particular company identified by its id',
      operationId: 'ProductOrderWithOption',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1product~1order~1{sku}~1{subjectId}/post/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Places a product order',
      tags: ['v1-product'],
    }),
    validator('param', type({ sku: 'string', option: 'string', subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    describeRoute({
      description:
        'Place an order for a particular product identified by its SKU for a particular company identified by its id',
      operationId: 'ProductOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  identity: 'string',
                  option: 'string',
                  ordered:
                    Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  owner: 'string',
                  price: type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  sku: 'string',
                  status: 'string',
                  subjectId: 'string',
                  subjectValue: 'string',
                }),
              ),
            },
          },
          description: 'Product order details',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Places a product order',
      tags: ['v1-product'],
    }),
    validator('param', type({ sku: 'string', subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/search/:subjectId',
    describeRoute({
      description: 'Search for possible products for a particular company identified by its id',
      operationId: 'ProductSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'availability?': 'string',
                    'category?': 'string',
                    'countryCode?': 'string',
                    'description?': 'string',
                    'hasOptions?': 'boolean',
                    'options?': 'string[]',
                    'price?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'provider?': 'string',
                    'sku?': 'string',
                    'type?': 'string',
                  }),
                ).array(),
              ),
            },
          },
          description: 'List of products',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a list of products',
      tags: ['v1-product'],
    }),
    validator('param', type({ subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/status/:orderId',
    describeRoute({
      description: 'Retrieve the current status of an order identified by its order id',
      operationId: 'ProductStatus',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1product~1order~1{sku}~1{subjectId}/post/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns metadata for a order',
      tags: ['v1-product'],
    }),
    validator('param', type({ orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    describeRoute({
      description: 'Update an existing order identified by its order id',
      operationId: 'ProductUpdateAction',
      responses: {
        '200': { $ref: '#/paths/~1api~1v1~1product~1order~1{sku}~1{subjectId}/post/responses/200' },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Updates metadata of an order',
      tags: ['v1-product'],
    }),
    validator('param', type({ action: 'string', orderId: 'string' })),
    validator(
      'form',
      type({
        'credits?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Specify an amount of credits which should be added to the order'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/:orderId',
    describeRoute({
      description:
        'Retrieves the document or structured data associated with a completed order identified with its order id',
      operationId: 'ProductRetrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'childOrders?': 'string[]',
                    'data?': 'string',
                    mimeType: 'string',
                    productOrderId: 'string',
                    uri: 'string',
                  }),
                ).or(
                  type({
                    data: type({}),
                    mimeType: 'string',
                    productOrderId: 'string',
                    uri: 'string',
                  }),
                ),
              ),
            },
          },
          description: 'Details for retrieval of a delivered product',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Retrieves the result of an order',
      tags: ['v1-product'],
    }),
    validator('param', type({ orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/countries',
    describeRoute({
      description: 'Retrieve the list of all currently enabled countries',
      operationId: 'SystemCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(type({ 'country_code?': 'string', 'country_name?': 'string' })).array(),
              ),
            },
          },
          description: 'List of countries',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'fault?': 'string',
                  message: 'string',
                  tag: 'string',
                }),
              ),
            },
          },
          description: 'Detailed information about the error',
        },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a list of countries',
      tags: ['v1-system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/health',
    describeRoute({
      description:
        'Returns the health information for the official business registers based on usage.',
      operationId: 'HealthCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(type({ 'name?': 'string', 'status?': 'string' })).array()),
            },
          },
          description: 'List of the commercial registers and their health data',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns the health information for the official business registers based on usage.',
      tags: ['v1-system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/pricelist',
    describeRoute({
      description: 'Retrieve pricing rules for your subscription plan',
      operationId: 'SystemPricelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'cost_per_unit?': 'string',
                    'max?': 'string',
                    'metric_id?': 'string',
                    'min?': 'string',
                    'sku?': 'string',
                  }),
                ).array(),
              ),
            },
          },
          description: 'List of pricing rules',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a list of products with prices',
      tags: ['v1-system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/basic-check',
    describeRoute({
      description: 'Performs a basic verification check of a given TIN number and name.',
      operationId: 'TinVerificationBasicCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  matchStatus: 'string',
                  name: 'string',
                  possibleMatch: 'string',
                  tin: 'string',
                  validationStatus: 'string',
                }),
              ),
            },
          },
          description: 'Result of a basic TIN number check with company name',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Verifies a TIN number',
      tags: ['v1-tin-verification'],
    }),
    validator('query', type({ tin: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    describeRoute({
      description:
        'Performs an EIN name match using provided TIN Number. Additionally to the name lookup it will lookup company details',
      operationId: 'TinVerificationComprehensiveCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  einResult: 'string',
                  matchedCompanies:
                    Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
                  tinResult: 'string',
                }),
              ),
            },
          },
          description:
            'Result of a basic TIN number check with company name and the list of matched companies',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'EIN Name Lookup with TIN number and retrieves company data',
      tags: ['v1-tin-verification'],
    }),
    validator(
      'query',
      type({
        tin: 'string',
        name: 'string',
        'threshold?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/name-lookup',
    describeRoute({
      description: 'Performs an EIN name match using provided TIN Number',
      operationId: 'TinVerificationNameLookup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ matchStatus: 'string', possibleMatch: 'string', tin: 'string' }),
              ),
            },
          },
          description: 'Result of a EIN name lookup with TIN number',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'EIN Name Lookup with TIN number',
      tags: ['v1-tin-verification'],
    }),
    validator('query', type({ tin: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    describeRoute({
      description:
        'Basic verification of given VAT number against VIES. Optional parameters may help to build a better confidence score.',
      operationId: 'VatBasic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'candidate?': type(
                    Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                  ).array(),
                  'company?':
                    Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                  confidenceScore: 'number',
                  validationStatus: 'boolean',
                }),
              ),
            },
          },
          description: 'Denotes validity of checked VAT',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a verification result',
      tags: ['v1-vat-verification'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'companyAddress?': type('string').describe('company address lines'),
        'companyName?': type('string').describe('Company name'),
        'companyNumber?': type('string').describe('official company number'),
        vatNumber: type('string').describe('VAT number to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/comprehensive-check/:country',
    describeRoute({
      description:
        'Extended verification of given VAT number against VIES. Optional parameters may help to build a better confidence score.',
      operationId: 'VatComprehensive',
      responses: {
        '200': {
          $ref: '#/paths/~1api~1v1~1vat-verification~1basic-check~1{country}/post/responses/200',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a verification result and company data',
      tags: ['v1-vat-verification'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'companyAddress?': type('string').describe('company address lines'),
        'companyName?': type('string').describe('Company name'),
        'companyNumber?': type('string').describe('official company number'),
        vatNumber: type('string').describe('VAT number to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/leveltwo-check/:country',
    describeRoute({
      description:
        'Second Level Verification of VAT number against BMF Austria. Optional confirmation parameter can be provided to order a Confirmation Report.',
      operationId: 'VatLevelTwo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'address?': 'string',
                  'confirmation?': 'string',
                  level: 'string',
                  'name?': 'string',
                  validationStatus: 'boolean',
                }),
              ),
            },
          },
          description: 'Denotes second level validity result of checked VAT',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a level two verification result',
      tags: ['v1-vat-verification'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'confirmation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If a confirmation document should be ordered'),
        vatNumber: type('string').describe('VAT number to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/lookup/:country',
    describeRoute({
      description:
        'Reverse VAT Lookup: Search for companies and their VAT numbers by company name. Search is forwarded to a provider.',
      operationId: 'VatLookup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'matches?': type(
                    type({
                      'company?':
                        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                      'vat?': 'string',
                    }),
                  ).array(),
                  'searchterm_address?': 'string',
                  'searchterm_country?': 'string',
                  'searchterm_name?': 'string',
                  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  validationStatus: 'unknown',
                  level: 'unknown',
                }),
              ),
            },
          },
          description: 'Result of a VAT number reverse Lookup',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Returns a list of vat numbers with additional data',
      tags: ['v1-vat-verification'],
    }),
    validator('param', type({ country: 'string' })),
    validator(
      'form',
      type({
        'address?': type('string').describe('Company address'),
        name: type('string').describe('Company name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
