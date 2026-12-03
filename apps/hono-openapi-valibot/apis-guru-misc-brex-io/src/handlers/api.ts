import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(
                  v.partial(
                    v.object({
                      countryCode: v.string(),
                      id: v.string(),
                      registrationNumber: v.string(),
                      structured: v.string(),
                      text: v.string(),
                      time: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      type: v.string(),
                    }),
                  ),
                ),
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
    validator('param', v.object({ id: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      isin: v.string(),
                      listings: v.array(
                        v.partial(
                          v.object({
                            additionalSecurityType: v.string(),
                            exchCode: v.string(),
                            identifier: v.string(),
                            marketSector: v.string(),
                            name: v.string(),
                            securityDescription: v.string(),
                            securityType: v.string(),
                            shareClassId: v.string(),
                            stockId: v.string(),
                            symbol: v.string(),
                          }),
                        ),
                      ),
                      validIsin: v.boolean(),
                    }),
                  ),
                ),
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
      v.partial(
        v.object({
          isin: v.pipe(
            v.string(),
            v.description('A list of ISIN numbers seperated by comma (maximum) is 100'),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    company: v.object({
                      address: v.optional(v.array(v.string())),
                      country: v.string(),
                      dateOfIncorporation: v.optional(v.string()),
                      extraData: v.optional(v.object({})),
                      formattedAddress: v.optional(v.array(v.string())),
                      id: v.string(),
                      legalForm: v.optional(v.string()),
                      managingDirectors: v.optional(v.array(v.string())),
                      name: v.string(),
                      registrationNumber: v.string(),
                      requestTime: v.optional(v.pipe(v.number(), v.integer())),
                      secretaries: v.optional(v.array(v.string())),
                      sicNaceCodes: v.optional(v.array(v.string())),
                      status: v.optional(v.string()),
                    }),
                    current_page: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    isins: v.array(v.string()),
                    last_page: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    lei: v.string(),
                    next_page: v.string(),
                    total_num_isins: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    validLei: v.boolean(),
                  }),
                ),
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
    validator('param', v.object({ number: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
    validator('param', v.object({ country: v.string(), name: v.string() })),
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
    validator('param', v.object({ country: v.string(), number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/monitoring/changeTypes',
    describeRoute({
      description: 'Get current list of available ChangeTypes to subscribe to',
      operationId: 'CompanyMonitorChangeTypesList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'form',
      v.object({
        callbackUrl: v.pipe(v.string(), v.description('Callback URL')),
        changeType: v.pipe(v.string(), v.description('ChangeType to monitor')),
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
    validator('param', v.object({ id: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      callbackCount: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      callbackUrl: v.string(),
                      created: v.lazy(
                        () =>
                          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      ),
                      monitorStatus: v.string(),
                      notificationId: v.string(),
                      subjectId: v.string(),
                    }),
                  ),
                ),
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
    validator('param', v.object({ id: v.string() })),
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
              schema: resolver(v.object({ monitorStatus: v.string(), notificationId: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('form', v.object({ callbackUrl: v.pipe(v.string(), v.description('Callback URL')) })),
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
    validator('param', v.object({ id: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      address: v.array(v.string()),
                      country: v.string(),
                      dateOfIncorporation: v.string(),
                      extraData: v.object({}),
                      formattedAddress: v.array(v.string()),
                      id: v.string(),
                      legalForm: v.string(),
                      managingDirectors: v.array(v.string()),
                      name: v.string(),
                      registrationNumber: v.string(),
                      requestTime: v.pipe(v.number(), v.integer()),
                      secretaries: v.array(v.string()),
                      sicNaceCodes: v.array(v.string()),
                      status: v.string(),
                    }),
                  ),
                ),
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
    validator('param', v.object({ country: v.string(), name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
    validator('param', v.object({ country: v.string(), number: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          address: v.pipe(v.string(), v.description('Company address (or address partial)')),
          name: v.pipe(v.string(), v.description('Company name')),
          number: v.pipe(v.string(), v.description('Company registration number')),
          phone: v.pipe(v.string(), v.description('Company contact phone number')),
          url: v.pipe(v.string(), v.description('Company url')),
          vat: v.pipe(v.string(), v.description('Company VAT number')),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          data: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string(), country: v.string() })),
    validator('query', v.partial(v.object({ lang: v.picklist(['', 'OG', 'EN']) }))),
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
      v.object({ id: v.string(), dataset: v.picklist(['', 'mini', 'master', 'full', 'refresh']) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          check_stock_listing: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          lang: v.picklist(['', 'EN', 'ES', 'FR']),
        }),
      ),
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
                v.object({
                  confidence_score: v.string(),
                  confidence_score_explanation: v.string(),
                  dba_score: v.string(),
                  dba_score_explanation: v.string(),
                  ein: v.string(),
                  irs_score: v.string(),
                  irs_score_explanation: v.string(),
                  timestamp: v.number(),
                  validationStatus: v.boolean(),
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
    validator('query', v.object({ ein: v.string() })),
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
                v.object({
                  ein: v.string(),
                  matched_ein_companies: v.lazy(
                    () =>
                      Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
                  ),
                  timestamp: v.number(),
                  validationStatus: v.boolean(),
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
    validator('query', v.object({ ein: v.string() })),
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
                v.object({
                  matched_ein_companies: v.optional(
                    v.array(
                      v.partial(
                        v.object({
                          address: v.array(v.string()),
                          company_score: v.number(),
                          company_score_explanation: v.string(),
                          confidence_score: v.number(),
                          confidence_score_explanation: v.string(),
                          dba_score: v.string(),
                          dba_score_explanation: v.string(),
                          ein: v.string(),
                          formattedAddress: v.array(v.string()),
                          irs_score: v.string(),
                          irs_score_explanation: v.string(),
                          name: v.string(),
                          provided_status: v.string(),
                          provided_status_explanation: v.string(),
                        }),
                      ),
                    ),
                  ),
                  searchterm_name: v.string(),
                  searchterm_state: v.string(),
                  searchterm_zip: v.string(),
                  tight_search: v.boolean(),
                  timestamp: v.number(),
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
      v.object({
        name: v.string(),
        state: v.optional(v.string()),
        zip: v.optional(v.string()),
        tight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({ valid: v.boolean() })) } },
          description: 'Denotes validity of checked IBAN',
        },
        default: { $ref: '#/paths/~1api~1v1~1system~1countries/get/responses/default' },
      },
      security: [{ user_key: [] }],
      summary: 'Checks validity of an IBAN number',
      tags: ['v1-iban-verification'],
    }),
    validator(
      'form',
      v.object({
        ibanNumber: v.pipe(
          v.string(),
          v.description('IBAN number to validate'),
          v.metadata({ examples: ['AT483200000012345864'] }),
        ),
      }),
    ),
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
    validator(
      'form',
      v.object({
        ibanNumber: v.pipe(
          v.string(),
          v.description('IBAN number to validate'),
          v.metadata({ examples: ['AT483200000012345864'] }),
        ),
      }),
    ),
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
                v.object({
                  companyName: v.optional(v.string()),
                  confidenceScore: v.number(),
                  nifNumber: v.number(),
                  validationStatus: v.boolean(),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.object({
        companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
        companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
        nifNumber: v.pipe(v.string(), v.description('NIF number to validate')),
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
                v.object({
                  activity: v.optional(v.object({})),
                  address: v.optional(v.string()),
                  capital: v.optional(v.number()),
                  companyName: v.optional(v.string()),
                  confidenceScore: v.number(),
                  currency: v.optional(v.string()),
                  email: v.optional(v.string()),
                  fax: v.optional(v.string()),
                  geo: v.optional(v.string()),
                  legalType: v.optional(v.string()),
                  nifNumber: v.number(),
                  phone: v.optional(v.string()),
                  status: v.optional(v.object({})),
                  validationStatus: v.boolean(),
                  website: v.optional(v.string()),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.object({
        companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
        companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
        nifNumber: v.pipe(v.string(), v.description('NIF number to validate')),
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
                v.array(
                  v.partial(
                    v.object({
                      active: v.boolean(),
                      caseId: v.string(),
                      created: v.lazy(
                        () =>
                          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      ),
                      identifier: v.string(),
                      structured: v.string(),
                      updated: v.string(),
                      webhook: v.string(),
                    }),
                  ),
                ),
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
    validator('param', v.object({ id: v.string() })),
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
                v.partial(
                  v.object({
                    active: v.boolean(),
                    caseId: v.string(),
                    created: v.lazy(
                      () =>
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    ),
                    identifier: v.string(),
                    structured: v.string(),
                    updated: v.string(),
                    webhook: v.string(),
                  }),
                ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          Webhook: v.pipe(
            v.string(),
            v.description(
              'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
            ),
            v.metadata({ examples: ['null'] }),
          ),
        }),
      ),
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
    validator('param', v.object({ type: v.picklist(['', 'B', 'P']), search: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          Aliases: v.pipe(
            v.string(),
            v.description(
              'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          Country: v.pipe(
            v.string(),
            v.description(
              'Optional name of Country to assist in identifying matches based upon location/geography.',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          DOB: v.pipe(
            v.string(),
            v.description('Optional parameter for date of birth name when doing a person search'),
            v.metadata({ examples: ['null'] }),
          ),
          FamilyName: v.pipe(
            v.string(),
            v.description('Optional parameter for last name when doing a person search'),
            v.metadata({ examples: ['null'] }),
          ),
          Filters: v.pipe(
            v.string(),
            v.description(
              'Optional parameter for restricting search when doing a person search (seperated by commas)',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          GivenName: v.pipe(
            v.string(),
            v.description('Optional parameter for first name when doing a person search'),
            v.metadata({ examples: ['null'] }),
          ),
          LEI: v.pipe(
            v.string(),
            v.description(
              'Optional Legal Entity Identifier for additional business identifier verification.',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          Locale: v.pipe(
            v.string(),
            v.description(
              'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          Medialists: v.pipe(
            v.string(),
            v.description(
              'Optional parameter for selecting only specific media lists. By default all lists are queried',
            ),
            v.metadata({ examples: ['NMEDIA'] }),
          ),
          MiddleName: v.pipe(
            v.string(),
            v.description('Optional parameter for middle name when doing a person search'),
            v.metadata({ examples: ['null'] }),
          ),
          Monitoring: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If this Pep Sanction Check should be continuesly monitored.'),
            v.metadata({ examples: [false] }),
          ),
          Peplists: v.pipe(
            v.string(),
            v.description(
              'Optional parameter for selecting only specific pep lists. By default all lists are queried',
            ),
            v.metadata({ examples: ['GOV,PEPD,SOE'] }),
          ),
          Region: v.pipe(
            v.string(),
            v.description(
              'Optional name of Region or State to assist in identifying matches based upon location/geography.',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          SmartMatch: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Optional parameter for enabling SmartMatch to retrieve more results'),
            v.metadata({ examples: [false] }),
          ),
          Watchlists: v.pipe(
            v.string(),
            v.description(
              'Optional parameter for selecting only specific watch lists. By default all lists are queried',
            ),
            v.metadata({ examples: ['SANCTIONS,FINANCE,TERRORISM,CRIME,SMAGOV,OFAC,MEDICAL'] }),
          ),
          Webhook: v.pipe(
            v.string(),
            v.description(
              'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
            ),
            v.metadata({ examples: ['null'] }),
          ),
        }),
      ),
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
                v.object({
                  listsChecked: v.string(),
                  results: v.optional(
                    v.partial(
                      v.object({
                        Excerpts: v.string(),
                        ResultsURL: v.string(),
                        SearchType: v.string(),
                        SourceAgency: v.string(),
                        SourceEntity: v.string(),
                        SourceID: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        SourceName: v.string(),
                        SourceType: v.string(),
                      }),
                    ),
                  ),
                  search: v.string(),
                  status: v.string(),
                  timestamp: v.lazy(
                    () =>
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  ),
                  type: v.string(),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.picklist(['application/json', 'application/pdf']), 'application/json'),
      }),
    ),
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
                v.object({
                  availability: v.string(),
                  category: v.string(),
                  countryCode: v.string(),
                  description: v.string(),
                  hasOptions: v.boolean(),
                  options: v.array(v.string()),
                  price: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  provider: v.string(),
                  sku: v.string(),
                  type: v.string(),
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
    validator('param', v.object({ sku: v.string(), subjectId: v.string() })),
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
                v.object({
                  countryCode: v.optional(v.string()),
                  description: v.optional(v.string()),
                  form: v.optional(v.string()),
                  method: v.optional(v.string()),
                  name: v.optional(v.string()),
                  price: v.optional(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  ),
                  sku: v.optional(v.string()),
                  url: v.string(),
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
    validator('param', v.object({ country: v.string() })),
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
    validator('param', v.object({ notifierId: v.string() })),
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
                v.object({
                  callback: v.string(),
                  identity: v.optional(v.string()),
                  lastCallTime: v.lazy(
                    () =>
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  ),
                  lastResponseCode: v.pipe(v.number(), v.integer()),
                  notifierType: v.string(),
                  productOrderIdentity: v.string(),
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
    validator('param', v.object({ orderId: v.string(), type: v.string(), uri: v.string() })),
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
      v.partial(
        v.object({
          companyName: v.pipe(
            v.string(),
            v.description(
              'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          contactEmail: v.pipe(
            v.string(),
            v.description(
              'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          contactPhone: v.pipe(
            v.string(),
            v.description(
              'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          costConfirmation: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If the concierge cost should require additional confirmation if a threshold is reached (configured on your plan)',
            ),
            v.metadata({ examples: [false] }),
          ),
          country: v.pipe(
            v.string(),
            v.description('Two letter ISO code of the country of the company'),
            v.metadata({ examples: ['null'] }),
          ),
          financialData: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If you want financial data of the company to be retrieved'),
            v.metadata({ examples: [false] }),
          ),
          historicInformation: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If you want historical data of the company to be retrieved'),
            v.metadata({ examples: [false] }),
          ),
          informationRequirements: v.pipe(
            v.string(),
            v.description(
              'Requirements on what document or information should be provided. Please be very precise',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          locationInvestigation: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If the companies residency should be investigated'),
            v.metadata({ examples: [false] }),
          ),
          priority: v.pipe(
            v.string(),
            v.description('Priority of order: standard/express are allowed'),
            v.metadata({ examples: ['standard'] }),
          ),
          registerData: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If you want register data of the company to be retrieved'),
            v.metadata({ examples: [false] }),
          ),
          registerNumber: v.pipe(
            v.string(),
            v.description(
              'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
            ),
            v.metadata({ examples: ['null'] }),
          ),
          subjectId: v.pipe(
            v.string(),
            v.description('Kompanyid of the company you want to place the order for'),
            v.metadata({ examples: ['null'] }),
          ),
        }),
      ),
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
      v.object({
        callbackUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
            ),
            v.metadata({ examples: ['null'] }),
          ),
        ),
        credits: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Specify a maximum amount of credits which should be used. To disable use -1',
            ),
            v.metadata({ examples: [-1] }),
          ),
        ),
        includeDocs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include purchase of register document to ubo report'),
            v.metadata({ examples: [false] }),
          ),
        ),
        levels: v.optional(
          v.pipe(
            v.string(),
            v.description('Define a threshold for different levels of crawling'),
            v.metadata({ examples: ['25,50'] }),
          ),
        ),
        strategy: v.optional(
          v.pipe(
            v.string(),
            v.description('Choose a matching strategy. Available options (FULL,LEVELS)'),
            v.metadata({ examples: ['FULL'] }),
          ),
        ),
        subjectId: v.pipe(
          v.string(),
          v.description(
            'KYC API Id (32 byte hexid) of the company you want to place the order for',
          ),
          v.metadata({ examples: ['null'] }),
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
    validator('param', v.object({ sku: v.string(), option: v.string(), subjectId: v.string() })),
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
                v.object({
                  identity: v.string(),
                  option: v.string(),
                  ordered: v.lazy(
                    () =>
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  ),
                  owner: v.string(),
                  price: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  sku: v.string(),
                  status: v.string(),
                  subjectId: v.string(),
                  subjectValue: v.string(),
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
    validator('param', v.object({ sku: v.string(), subjectId: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      availability: v.string(),
                      category: v.string(),
                      countryCode: v.string(),
                      description: v.string(),
                      hasOptions: v.boolean(),
                      options: v.array(v.string()),
                      price: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      provider: v.string(),
                      sku: v.string(),
                      type: v.string(),
                    }),
                  ),
                ),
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
    validator('param', v.object({ subjectId: v.string() })),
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
    validator('param', v.object({ orderId: v.string() })),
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
    validator('param', v.object({ action: v.string(), orderId: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          credits: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Specify an amount of credits which should be added to the order'),
            v.metadata({ examples: [100] }),
          ),
        }),
      ),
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
                v.union([
                  v.object({
                    childOrders: v.optional(v.array(v.string())),
                    data: v.optional(v.string()),
                    mimeType: v.string(),
                    productOrderId: v.string(),
                    uri: v.string(),
                  }),
                  v.object({
                    data: v.object({}),
                    mimeType: v.string(),
                    productOrderId: v.string(),
                    uri: v.string(),
                  }),
                ]),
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
    validator('param', v.object({ orderId: v.string() })),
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
                v.array(
                  v.partial(v.object({ country_code: v.string(), country_name: v.string() })),
                ),
              ),
            },
          },
          description: 'List of countries',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  fault: v.optional(v.string()),
                  message: v.string(),
                  tag: v.string(),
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
              schema: resolver(
                v.array(v.partial(v.object({ name: v.string(), status: v.string() }))),
              ),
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
                v.array(
                  v.partial(
                    v.object({
                      cost_per_unit: v.string(),
                      max: v.string(),
                      metric_id: v.string(),
                      min: v.string(),
                      sku: v.string(),
                    }),
                  ),
                ),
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
                v.object({
                  matchStatus: v.string(),
                  name: v.string(),
                  possibleMatch: v.string(),
                  tin: v.string(),
                  validationStatus: v.string(),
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
    validator('query', v.object({ tin: v.string(), name: v.string() })),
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
                v.object({
                  einResult: v.string(),
                  matchedCompanies:
                    Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
                  tinResult: v.string(),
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
      v.object({
        tin: v.string(),
        name: v.string(),
        threshold: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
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
                v.object({ matchStatus: v.string(), possibleMatch: v.string(), tin: v.string() }),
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
    validator('query', v.object({ tin: v.string() })),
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
                v.object({
                  candidate: v.optional(
                    v.array(
                      v.lazy(
                        () =>
                          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                      ),
                    ),
                  ),
                  company: v.optional(
                    v.lazy(
                      () =>
                        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                    ),
                  ),
                  confidenceScore: v.number(),
                  validationStatus: v.boolean(),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.object({
        companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
        companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
        companyNumber: v.optional(v.pipe(v.string(), v.description('official company number'))),
        vatNumber: v.pipe(v.string(), v.description('VAT number to validate')),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.object({
        companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
        companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
        companyNumber: v.optional(v.pipe(v.string(), v.description('official company number'))),
        vatNumber: v.pipe(v.string(), v.description('VAT number to validate')),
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
                v.object({
                  address: v.optional(v.string()),
                  confirmation: v.optional(v.string()),
                  level: v.string(),
                  name: v.optional(v.string()),
                  validationStatus: v.boolean(),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.object({
        confirmation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If a confirmation document should be ordered'),
          ),
        ),
        vatNumber: v.pipe(v.string(), v.description('VAT number to validate')),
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
                v.pipe(
                  v.looseObject({
                    matches: v.optional(
                      v.array(
                        v.partial(
                          v.object({
                            company: v.lazy(
                              () =>
                                Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                            ),
                            vat: v.string(),
                          }),
                        ),
                      ),
                    ),
                    searchterm_address: v.optional(v.string()),
                    searchterm_country: v.optional(v.string()),
                    searchterm_name: v.optional(v.string()),
                    timestamp: v.optional(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    ),
                  }),
                  v.check((input) => ['validationStatus', 'level'].every((key) => key in input)),
                ),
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
    validator('param', v.object({ country: v.string() })),
    validator(
      'form',
      v.object({
        address: v.optional(
          v.pipe(v.string(), v.description('Company address'), v.metadata({ examples: ['null'] })),
        ),
        name: v.pipe(v.string(), v.description('Company name'), v.metadata({ examples: ['null'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
