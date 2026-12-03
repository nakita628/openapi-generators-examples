import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(
                  z.object({
                    countryCode: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    registrationNumber: z.string().exactOptional(),
                    structured: z.string().exactOptional(),
                    text: z.string().exactOptional(),
                    time: z.iso.date().exactOptional(),
                    type: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ id: z.string() })),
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
                z.array(
                  z.object({
                    isin: z.string().exactOptional(),
                    listings: z
                      .array(
                        z.object({
                          additionalSecurityType: z.string().exactOptional(),
                          exchCode: z.string().exactOptional(),
                          identifier: z.string().exactOptional(),
                          marketSector: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                          securityDescription: z.string().exactOptional(),
                          securityType: z.string().exactOptional(),
                          shareClassId: z.string().exactOptional(),
                          stockId: z.string().exactOptional(),
                          symbol: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    validIsin: z.boolean().exactOptional(),
                  }),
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
      z.object({
        isin: z
          .string()
          .meta({ description: 'A list of ISIN numbers seperated by comma (maximum) is 100' })
          .exactOptional(),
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
                z.object({
                  company: z
                    .object({
                      address: z.array(z.string()).exactOptional(),
                      country: z.string(),
                      dateOfIncorporation: z.string().exactOptional(),
                      extraData: z.object({}).exactOptional(),
                      formattedAddress: z.array(z.string()).exactOptional(),
                      id: z.string(),
                      legalForm: z.string().exactOptional(),
                      managingDirectors: z.array(z.string()).exactOptional(),
                      name: z.string(),
                      registrationNumber: z.string(),
                      requestTime: z.int().exactOptional(),
                      secretaries: z.array(z.string()).exactOptional(),
                      sicNaceCodes: z.array(z.string()).exactOptional(),
                      status: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  current_page: z.int32().exactOptional(),
                  isins: z.array(z.string()).exactOptional(),
                  last_page: z.int32().exactOptional(),
                  lei: z.string().exactOptional(),
                  next_page: z.string().exactOptional(),
                  total_num_isins: z.int32().exactOptional(),
                  validLei: z.boolean().exactOptional(),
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
    validator('param', z.object({ number: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ country: z.string(), name: z.string() })),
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
    validator('param', z.object({ country: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/monitoring/changeTypes',
    describeRoute({
      description: 'Get current list of available ChangeTypes to subscribe to',
      operationId: 'CompanyMonitorChangeTypesList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'form',
      z.object({
        callbackUrl: z.string().meta({ description: 'Callback URL' }),
        changeType: z.string().meta({ description: 'ChangeType to monitor' }),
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
    validator('param', z.object({ id: z.string() })),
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
                z.array(
                  z.object({
                    callbackCount: z.int32().exactOptional(),
                    callbackUrl: z.string().exactOptional(),
                    created: z
                      .lazy(
                        () =>
                          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      )
                      .exactOptional(),
                    monitorStatus: z.string().exactOptional(),
                    notificationId: z.string().exactOptional(),
                    subjectId: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ id: z.string() })),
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
              schema: resolver(z.object({ monitorStatus: z.string(), notificationId: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('form', z.object({ callbackUrl: z.string().meta({ description: 'Callback URL' }) })),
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
    validator('param', z.object({ id: z.string() })),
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
                z.array(
                  z.object({
                    address: z.array(z.string()).exactOptional(),
                    country: z.string().exactOptional(),
                    dateOfIncorporation: z.string().exactOptional(),
                    extraData: z.object({}).exactOptional(),
                    formattedAddress: z.array(z.string()).exactOptional(),
                    id: z.string().exactOptional(),
                    legalForm: z.string().exactOptional(),
                    managingDirectors: z.array(z.string()).exactOptional(),
                    name: z.string().exactOptional(),
                    registrationNumber: z.string().exactOptional(),
                    requestTime: z.int().exactOptional(),
                    secretaries: z.array(z.string()).exactOptional(),
                    sicNaceCodes: z.array(z.string()).exactOptional(),
                    status: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ country: z.string(), name: z.string() })),
    validator('query', z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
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
    validator('param', z.object({ country: z.string(), number: z.string() })),
    validator('query', z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        address: z
          .string()
          .meta({ description: 'Company address (or address partial)' })
          .exactOptional(),
        name: z.string().meta({ description: 'Company name' }).exactOptional(),
        number: z.string().meta({ description: 'Company registration number' }).exactOptional(),
        phone: z.string().meta({ description: 'Company contact phone number' }).exactOptional(),
        url: z.string().meta({ description: 'Company url' }).exactOptional(),
        vat: z.string().meta({ description: 'Company VAT number' }).exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        data: z.stringbool().exactOptional(),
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
    validator('param', z.object({ id: z.string(), country: z.string() })),
    validator('query', z.object({ lang: z.enum(['', 'OG', 'EN']).exactOptional() })),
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
      z.object({ id: z.string(), dataset: z.enum(['', 'mini', 'master', 'full', 'refresh']) }),
    ),
    validator(
      'query',
      z.object({
        check_stock_listing: z.stringbool().exactOptional(),
        lang: z.enum(['', 'EN', 'ES', 'FR']).exactOptional(),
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
                z.object({
                  confidence_score: z.string(),
                  confidence_score_explanation: z.string(),
                  dba_score: z.string(),
                  dba_score_explanation: z.string(),
                  ein: z.string(),
                  irs_score: z.string(),
                  irs_score_explanation: z.string(),
                  timestamp: z.number(),
                  validationStatus: z.boolean(),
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
    validator('query', z.object({ ein: z.string() })),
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
                z.object({
                  ein: z.string(),
                  matched_ein_companies: z.lazy(
                    () =>
                      Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
                  ),
                  timestamp: z.number(),
                  validationStatus: z.boolean(),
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
    validator('query', z.object({ ein: z.string() })),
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
                z.object({
                  matched_ein_companies: z
                    .array(
                      z.object({
                        address: z.array(z.string()).exactOptional(),
                        company_score: z.number().exactOptional(),
                        company_score_explanation: z.string().exactOptional(),
                        confidence_score: z.number().exactOptional(),
                        confidence_score_explanation: z.string().exactOptional(),
                        dba_score: z.string().exactOptional(),
                        dba_score_explanation: z.string().exactOptional(),
                        ein: z.string().exactOptional(),
                        formattedAddress: z.array(z.string()).exactOptional(),
                        irs_score: z.string().exactOptional(),
                        irs_score_explanation: z.string().exactOptional(),
                        name: z.string().exactOptional(),
                        provided_status: z.string().exactOptional(),
                        provided_status_explanation: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  searchterm_name: z.string(),
                  searchterm_state: z.string(),
                  searchterm_zip: z.string(),
                  tight_search: z.boolean(),
                  timestamp: z.number(),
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
      z.object({
        name: z.string(),
        state: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        tight: z.stringbool().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.object({ valid: z.boolean() })) } },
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
      z.object({
        ibanNumber: z
          .string()
          .meta({ description: 'IBAN number to validate', examples: ['AT483200000012345864'] }),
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
      z.object({
        ibanNumber: z
          .string()
          .meta({ description: 'IBAN number to validate', examples: ['AT483200000012345864'] }),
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
                z.object({
                  companyName: z.string().exactOptional(),
                  confidenceScore: z.number(),
                  nifNumber: z.number(),
                  validationStatus: z.boolean(),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
        companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
        nifNumber: z.string().meta({ description: 'NIF number to validate' }),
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
                z.object({
                  activity: z.object({}).exactOptional(),
                  address: z.string().exactOptional(),
                  capital: z.number().exactOptional(),
                  companyName: z.string().exactOptional(),
                  confidenceScore: z.number(),
                  currency: z.string().exactOptional(),
                  email: z.string().exactOptional(),
                  fax: z.string().exactOptional(),
                  geo: z.string().exactOptional(),
                  legalType: z.string().exactOptional(),
                  nifNumber: z.number(),
                  phone: z.string().exactOptional(),
                  status: z.object({}).exactOptional(),
                  validationStatus: z.boolean(),
                  website: z.string().exactOptional(),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
        companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
        nifNumber: z.string().meta({ description: 'NIF number to validate' }),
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
                z.array(
                  z.object({
                    active: z.boolean().exactOptional(),
                    caseId: z.string().exactOptional(),
                    created: z
                      .lazy(
                        () =>
                          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      )
                      .exactOptional(),
                    identifier: z.string().exactOptional(),
                    structured: z.string().exactOptional(),
                    updated: z.string().exactOptional(),
                    webhook: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ id: z.string() })),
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
                z.object({
                  active: z.boolean().exactOptional(),
                  caseId: z.string().exactOptional(),
                  created: z
                    .lazy(
                      () =>
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    )
                    .exactOptional(),
                  identifier: z.string().exactOptional(),
                  structured: z.string().exactOptional(),
                  updated: z.string().exactOptional(),
                  webhook: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'form',
      z.object({
        Webhook: z
          .string()
          .meta({
            description:
              'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
            examples: ['null'],
          })
          .exactOptional(),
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
    validator('param', z.object({ type: z.enum(['', 'B', 'P']), search: z.string() })),
    validator(
      'form',
      z.object({
        Aliases: z
          .string()
          .meta({
            description:
              'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
            examples: ['null'],
          })
          .exactOptional(),
        Country: z
          .string()
          .meta({
            description:
              'Optional name of Country to assist in identifying matches based upon location/geography.',
            examples: ['null'],
          })
          .exactOptional(),
        DOB: z
          .string()
          .meta({
            description: 'Optional parameter for date of birth name when doing a person search',
            examples: ['null'],
          })
          .exactOptional(),
        FamilyName: z
          .string()
          .meta({
            description: 'Optional parameter for last name when doing a person search',
            examples: ['null'],
          })
          .exactOptional(),
        Filters: z
          .string()
          .meta({
            description:
              'Optional parameter for restricting search when doing a person search (seperated by commas)',
            examples: ['null'],
          })
          .exactOptional(),
        GivenName: z
          .string()
          .meta({
            description: 'Optional parameter for first name when doing a person search',
            examples: ['null'],
          })
          .exactOptional(),
        LEI: z
          .string()
          .meta({
            description:
              'Optional Legal Entity Identifier for additional business identifier verification.',
            examples: ['null'],
          })
          .exactOptional(),
        Locale: z
          .string()
          .meta({
            description:
              'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
            examples: ['null'],
          })
          .exactOptional(),
        Medialists: z
          .string()
          .meta({
            description:
              'Optional parameter for selecting only specific media lists. By default all lists are queried',
            examples: ['NMEDIA'],
          })
          .exactOptional(),
        MiddleName: z
          .string()
          .meta({
            description: 'Optional parameter for middle name when doing a person search',
            examples: ['null'],
          })
          .exactOptional(),
        Monitoring: z
          .stringbool()
          .meta({
            description: 'If this Pep Sanction Check should be continuesly monitored.',
            examples: [false],
          })
          .exactOptional(),
        Peplists: z
          .string()
          .meta({
            description:
              'Optional parameter for selecting only specific pep lists. By default all lists are queried',
            examples: ['GOV,PEPD,SOE'],
          })
          .exactOptional(),
        Region: z
          .string()
          .meta({
            description:
              'Optional name of Region or State to assist in identifying matches based upon location/geography.',
            examples: ['null'],
          })
          .exactOptional(),
        SmartMatch: z
          .stringbool()
          .meta({
            description: 'Optional parameter for enabling SmartMatch to retrieve more results',
            examples: [false],
          })
          .exactOptional(),
        Watchlists: z
          .string()
          .meta({
            description:
              'Optional parameter for selecting only specific watch lists. By default all lists are queried',
            examples: ['SANCTIONS,FINANCE,TERRORISM,CRIME,SMAGOV,OFAC,MEDICAL'],
          })
          .exactOptional(),
        Webhook: z
          .string()
          .meta({
            description:
              'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
            examples: ['null'],
          })
          .exactOptional(),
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
                z.object({
                  listsChecked: z.string(),
                  results: z
                    .object({
                      Excerpts: z.string().exactOptional(),
                      ResultsURL: z.string().exactOptional(),
                      SearchType: z.string().exactOptional(),
                      SourceAgency: z.string().exactOptional(),
                      SourceEntity: z.string().exactOptional(),
                      SourceID: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .exactOptional(),
                      SourceName: z.string().exactOptional(),
                      SourceType: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  search: z.string(),
                  status: z.string(),
                  timestamp: z.lazy(
                    () =>
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  ),
                  type: z.string(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'application/pdf'])
          .default('application/json')
          .exactOptional(),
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
                z.object({
                  availability: z.string(),
                  category: z.string(),
                  countryCode: z.string(),
                  description: z.string(),
                  hasOptions: z.boolean(),
                  options: z.array(z.string()),
                  price: z.float32(),
                  provider: z.string(),
                  sku: z.string(),
                  type: z.string(),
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
    validator('param', z.object({ sku: z.string(), subjectId: z.string() })),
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
                z.object({
                  countryCode: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  form: z.string().exactOptional(),
                  method: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  price: z.float32().exactOptional(),
                  sku: z.string().exactOptional(),
                  url: z.string(),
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
    validator('param', z.object({ country: z.string() })),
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
    validator('param', z.object({ notifierId: z.string() })),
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
                z.object({
                  callback: z.string(),
                  identity: z.string().exactOptional(),
                  lastCallTime: z.lazy(
                    () =>
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  ),
                  lastResponseCode: z.int(),
                  notifierType: z.string(),
                  productOrderIdentity: z.string(),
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
    validator('param', z.object({ orderId: z.string(), type: z.string(), uri: z.string() })),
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
      z.object({
        companyName: z
          .string()
          .meta({
            description:
              'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
            examples: ['null'],
          })
          .exactOptional(),
        contactEmail: z
          .string()
          .meta({
            description:
              'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
            examples: ['null'],
          })
          .exactOptional(),
        contactPhone: z
          .string()
          .meta({
            description:
              'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
            examples: ['null'],
          })
          .exactOptional(),
        costConfirmation: z
          .stringbool()
          .meta({
            description:
              'If the concierge cost should require additional confirmation if a threshold is reached (configured on your plan)',
            examples: [false],
          })
          .exactOptional(),
        country: z
          .string()
          .meta({
            description: 'Two letter ISO code of the country of the company',
            examples: ['null'],
          })
          .exactOptional(),
        financialData: z
          .stringbool()
          .meta({
            description: 'If you want financial data of the company to be retrieved',
            examples: [false],
          })
          .exactOptional(),
        historicInformation: z
          .stringbool()
          .meta({
            description: 'If you want historical data of the company to be retrieved',
            examples: [false],
          })
          .exactOptional(),
        informationRequirements: z
          .string()
          .meta({
            description:
              'Requirements on what document or information should be provided. Please be very precise',
            examples: ['null'],
          })
          .exactOptional(),
        locationInvestigation: z
          .stringbool()
          .meta({
            description: 'If the companies residency should be investigated',
            examples: [false],
          })
          .exactOptional(),
        priority: z
          .string()
          .meta({
            description: 'Priority of order: standard/express are allowed',
            examples: ['standard'],
          })
          .exactOptional(),
        registerData: z
          .stringbool()
          .meta({
            description: 'If you want register data of the company to be retrieved',
            examples: [false],
          })
          .exactOptional(),
        registerNumber: z
          .string()
          .meta({
            description:
              'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
            examples: ['null'],
          })
          .exactOptional(),
        subjectId: z
          .string()
          .meta({
            description: 'Kompanyid of the company you want to place the order for',
            examples: ['null'],
          })
          .exactOptional(),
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
      z.object({
        callbackUrl: z
          .string()
          .meta({
            description:
              'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
            examples: ['null'],
          })
          .exactOptional(),
        credits: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Specify a maximum amount of credits which should be used. To disable use -1',
            examples: [-1],
          })
          .exactOptional(),
        includeDocs: z
          .stringbool()
          .meta({
            description: 'Include purchase of register document to ubo report',
            examples: [false],
          })
          .exactOptional(),
        levels: z
          .string()
          .meta({
            description: 'Define a threshold for different levels of crawling',
            examples: ['25,50'],
          })
          .exactOptional(),
        strategy: z
          .string()
          .meta({
            description: 'Choose a matching strategy. Available options (FULL,LEVELS)',
            examples: ['FULL'],
          })
          .exactOptional(),
        subjectId: z
          .string()
          .meta({
            description:
              'KYC API Id (32 byte hexid) of the company you want to place the order for',
            examples: ['null'],
          }),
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
    validator('param', z.object({ sku: z.string(), option: z.string(), subjectId: z.string() })),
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
                z.object({
                  identity: z.string(),
                  option: z.string(),
                  ordered: z.lazy(
                    () =>
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                  ),
                  owner: z.string(),
                  price: z.float32(),
                  sku: z.string(),
                  status: z.string(),
                  subjectId: z.string(),
                  subjectValue: z.string(),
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
    validator('param', z.object({ sku: z.string(), subjectId: z.string() })),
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
                z.array(
                  z.object({
                    availability: z.string().exactOptional(),
                    category: z.string().exactOptional(),
                    countryCode: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    hasOptions: z.boolean().exactOptional(),
                    options: z.array(z.string()).exactOptional(),
                    price: z.float32().exactOptional(),
                    provider: z.string().exactOptional(),
                    sku: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ subjectId: z.string() })),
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
    validator('param', z.object({ orderId: z.string() })),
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
    validator('param', z.object({ action: z.string(), orderId: z.string() })),
    validator(
      'form',
      z.object({
        credits: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Specify an amount of credits which should be added to the order',
            examples: [100],
          })
          .exactOptional(),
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
                z.xor([
                  z.object({
                    childOrders: z.array(z.string()).exactOptional(),
                    data: z.string().exactOptional(),
                    mimeType: z.string(),
                    productOrderId: z.string(),
                    uri: z.string(),
                  }),
                  z.object({
                    data: z.object({}),
                    mimeType: z.string(),
                    productOrderId: z.string(),
                    uri: z.string(),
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
    validator('param', z.object({ orderId: z.string() })),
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
                z.array(
                  z.object({
                    country_code: z.string().exactOptional(),
                    country_name: z.string().exactOptional(),
                  }),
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
                z.object({
                  code: z.int32(),
                  fault: z.string().exactOptional(),
                  message: z.string(),
                  tag: z.string(),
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
                z.array(
                  z.object({
                    name: z.string().exactOptional(),
                    status: z.string().exactOptional(),
                  }),
                ),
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
                z.array(
                  z.object({
                    cost_per_unit: z.string().exactOptional(),
                    max: z.string().exactOptional(),
                    metric_id: z.string().exactOptional(),
                    min: z.string().exactOptional(),
                    sku: z.string().exactOptional(),
                  }),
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
                z.object({
                  matchStatus: z.string(),
                  name: z.string(),
                  possibleMatch: z.string(),
                  tin: z.string(),
                  validationStatus: z.string(),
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
    validator('query', z.object({ tin: z.string(), name: z.string() })),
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
                z.object({
                  einResult: z.string(),
                  matchedCompanies:
                    Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
                  tinResult: z.string(),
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
      z.object({
        tin: z.string(),
        name: z.string(),
        threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
                z.object({ matchStatus: z.string(), possibleMatch: z.string(), tin: z.string() }),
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
    validator('query', z.object({ tin: z.string() })),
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
                z.object({
                  candidate: z
                    .array(
                      z.lazy(
                        () =>
                          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                      ),
                    )
                    .exactOptional(),
                  company: z
                    .lazy(
                      () =>
                        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                    )
                    .exactOptional(),
                  confidenceScore: z.number(),
                  validationStatus: z.boolean(),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
        companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
        companyNumber: z.string().meta({ description: 'official company number' }).exactOptional(),
        vatNumber: z.string().meta({ description: 'VAT number to validate' }),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
        companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
        companyNumber: z.string().meta({ description: 'official company number' }).exactOptional(),
        vatNumber: z.string().meta({ description: 'VAT number to validate' }),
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
                z.object({
                  address: z.string().exactOptional(),
                  confirmation: z.string().exactOptional(),
                  level: z.string(),
                  name: z.string().exactOptional(),
                  validationStatus: z.boolean(),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        confirmation: z
          .stringbool()
          .meta({ description: 'If a confirmation document should be ordered' })
          .exactOptional(),
        vatNumber: z.string().meta({ description: 'VAT number to validate' }),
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
                z
                  .looseObject({
                    matches: z
                      .array(
                        z.object({
                          company: z
                            .lazy(
                              () =>
                                Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                            )
                            .exactOptional(),
                          vat: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    searchterm_address: z.string().exactOptional(),
                    searchterm_country: z.string().exactOptional(),
                    searchterm_name: z.string().exactOptional(),
                    timestamp: z.int32().exactOptional(),
                  })
                  .refine((val) => ['validationStatus', 'level'].every((key) => key in val)),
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
    validator('param', z.object({ country: z.string() })),
    validator(
      'form',
      z.object({
        address: z
          .string()
          .meta({ description: 'Company address', examples: ['null'] })
          .exactOptional(),
        name: z.string().meta({ description: 'Company name', examples: ['null'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
