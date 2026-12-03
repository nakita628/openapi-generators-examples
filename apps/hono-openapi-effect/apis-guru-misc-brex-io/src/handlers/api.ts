import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      countryCode: Schema.optionalKey(Schema.String),
                      id: Schema.optionalKey(Schema.String),
                      registrationNumber: Schema.optionalKey(Schema.String),
                      structured: Schema.optionalKey(Schema.String),
                      text: Schema.optionalKey(Schema.String),
                      time: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                      ),
                      type: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      isin: Schema.optionalKey(Schema.String),
                      listings: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            additionalSecurityType: Schema.optionalKey(Schema.String),
                            exchCode: Schema.optionalKey(Schema.String),
                            identifier: Schema.optionalKey(Schema.String),
                            marketSector: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                            securityDescription: Schema.optionalKey(Schema.String),
                            securityType: Schema.optionalKey(Schema.String),
                            shareClassId: Schema.optionalKey(Schema.String),
                            stockId: Schema.optionalKey(Schema.String),
                            symbol: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      validIsin: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A list of ISIN numbers seperated by comma (maximum) is 100',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    company: Schema.optionalKey(
                      Schema.Struct({
                        address: Schema.optionalKey(Schema.Array(Schema.String)),
                        country: Schema.String,
                        dateOfIncorporation: Schema.optionalKey(Schema.String),
                        extraData: Schema.optionalKey(Schema.Struct({})),
                        formattedAddress: Schema.optionalKey(Schema.Array(Schema.String)),
                        id: Schema.String,
                        legalForm: Schema.optionalKey(Schema.String),
                        managingDirectors: Schema.optionalKey(Schema.Array(Schema.String)),
                        name: Schema.String,
                        registrationNumber: Schema.String,
                        requestTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        secretaries: Schema.optionalKey(Schema.Array(Schema.String)),
                        sicNaceCodes: Schema.optionalKey(Schema.Array(Schema.String)),
                        status: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    isins: Schema.optionalKey(Schema.Array(Schema.String)),
                    last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    lei: Schema.optionalKey(Schema.String),
                    next_page: Schema.optionalKey(Schema.String),
                    total_num_isins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    validLei: Schema.optionalKey(Schema.Boolean),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/monitoring/changeTypes',
    describeRoute({
      description: 'Get current list of available ChangeTypes to subscribe to',
      operationId: 'CompanyMonitorChangeTypesList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callbackUrl: Schema.String.annotate({ description: 'Callback URL' }),
          changeType: Schema.String.annotate({ description: 'ChangeType to monitor' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      callbackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                      callbackUrl: Schema.optionalKey(Schema.String),
                      created: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                        ),
                      ),
                      monitorStatus: Schema.optionalKey(Schema.String),
                      notificationId: Schema.optionalKey(Schema.String),
                      subjectId: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ monitorStatus: Schema.String, notificationId: Schema.String }),
                ),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ callbackUrl: Schema.String.annotate({ description: 'Callback URL' }) }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      address: Schema.optionalKey(Schema.Array(Schema.String)),
                      country: Schema.optionalKey(Schema.String),
                      dateOfIncorporation: Schema.optionalKey(Schema.String),
                      extraData: Schema.optionalKey(Schema.Struct({})),
                      formattedAddress: Schema.optionalKey(Schema.Array(Schema.String)),
                      id: Schema.optionalKey(Schema.String),
                      legalForm: Schema.optionalKey(Schema.String),
                      managingDirectors: Schema.optionalKey(Schema.Array(Schema.String)),
                      name: Schema.optionalKey(Schema.String),
                      registrationNumber: Schema.optionalKey(Schema.String),
                      requestTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      secretaries: Schema.optionalKey(Schema.Array(Schema.String)),
                      sicNaceCodes: Schema.optionalKey(Schema.Array(Schema.String)),
                      status: Schema.optionalKey(Schema.String),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, number: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Company address (or address partial)' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Company registration number' }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Company contact phone number' }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'Company url' })),
          vat: Schema.optionalKey(Schema.String.annotate({ description: 'Company VAT number' })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          data: Schema.optionalKey(
            Schema.String.check(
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.optionalKey(Schema.Literals(['', 'OG', 'EN'])) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataset: Schema.Literals(['', 'mini', 'master', 'full', 'refresh']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_stock_listing: Schema.optionalKey(
            Schema.String.check(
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
          ),
          lang: Schema.optionalKey(Schema.Literals(['', 'EN', 'ES', 'FR'])),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    confidence_score: Schema.String,
                    confidence_score_explanation: Schema.String,
                    dba_score: Schema.String,
                    dba_score_explanation: Schema.String,
                    ein: Schema.String,
                    irs_score: Schema.String,
                    irs_score_explanation: Schema.String,
                    timestamp: Schema.Number,
                    validationStatus: Schema.Boolean,
                  }),
                ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ein: Schema.String,
                    matched_ein_companies: Schema.suspend(
                      () =>
                        Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
                    ),
                    timestamp: Schema.Number,
                    validationStatus: Schema.Boolean,
                  }),
                ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    matched_ein_companies: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(Schema.Array(Schema.String)),
                          company_score: Schema.optionalKey(Schema.Number),
                          company_score_explanation: Schema.optionalKey(Schema.String),
                          confidence_score: Schema.optionalKey(Schema.Number),
                          confidence_score_explanation: Schema.optionalKey(Schema.String),
                          dba_score: Schema.optionalKey(Schema.String),
                          dba_score_explanation: Schema.optionalKey(Schema.String),
                          ein: Schema.optionalKey(Schema.String),
                          formattedAddress: Schema.optionalKey(Schema.Array(Schema.String)),
                          irs_score: Schema.optionalKey(Schema.String),
                          irs_score_explanation: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          provided_status: Schema.optionalKey(Schema.String),
                          provided_status_explanation: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    searchterm_name: Schema.String,
                    searchterm_state: Schema.String,
                    searchterm_zip: Schema.String,
                    tight_search: Schema.Boolean,
                    timestamp: Schema.Number,
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          state: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          tight: Schema.optionalKey(
            Schema.String.check(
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
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ valid: Schema.Boolean }))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ibanNumber: Schema.String.annotate({
            description: 'IBAN number to validate',
            jsonSchemaExamples: ['AT483200000012345864'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ibanNumber: Schema.String.annotate({
            description: 'IBAN number to validate',
            jsonSchemaExamples: ['AT483200000012345864'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    companyName: Schema.optionalKey(Schema.String),
                    confidenceScore: Schema.Number,
                    nifNumber: Schema.Number,
                    validationStatus: Schema.Boolean,
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'company address lines' }),
          ),
          companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
          nifNumber: Schema.String.annotate({ description: 'NIF number to validate' }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    activity: Schema.optionalKey(Schema.Struct({})),
                    address: Schema.optionalKey(Schema.String),
                    capital: Schema.optionalKey(Schema.Number),
                    companyName: Schema.optionalKey(Schema.String),
                    confidenceScore: Schema.Number,
                    currency: Schema.optionalKey(Schema.String),
                    email: Schema.optionalKey(Schema.String),
                    fax: Schema.optionalKey(Schema.String),
                    geo: Schema.optionalKey(Schema.String),
                    legalType: Schema.optionalKey(Schema.String),
                    nifNumber: Schema.Number,
                    phone: Schema.optionalKey(Schema.String),
                    status: Schema.optionalKey(Schema.Struct({})),
                    validationStatus: Schema.Boolean,
                    website: Schema.optionalKey(Schema.String),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'company address lines' }),
          ),
          companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
          nifNumber: Schema.String.annotate({ description: 'NIF number to validate' }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      active: Schema.optionalKey(Schema.Boolean),
                      caseId: Schema.optionalKey(Schema.String),
                      created: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                        ),
                      ),
                      identifier: Schema.optionalKey(Schema.String),
                      structured: Schema.optionalKey(Schema.String),
                      updated: Schema.optionalKey(Schema.String),
                      webhook: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    active: Schema.optionalKey(Schema.Boolean),
                    caseId: Schema.optionalKey(Schema.String),
                    created: Schema.optionalKey(
                      Schema.suspend(
                        () =>
                          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      ),
                    ),
                    identifier: Schema.optionalKey(Schema.String),
                    structured: Schema.optionalKey(Schema.String),
                    updated: Schema.optionalKey(Schema.String),
                    webhook: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Webhook: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
              jsonSchemaExamples: ['null'],
            }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['', 'B', 'P']), search: Schema.String }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Aliases: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
              jsonSchemaExamples: ['null'],
            }),
          ),
          Country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional name of Country to assist in identifying matches based upon location/geography.',
              jsonSchemaExamples: ['null'],
            }),
          ),
          DOB: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional parameter for date of birth name when doing a person search',
              jsonSchemaExamples: ['null'],
            }),
          ),
          FamilyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional parameter for last name when doing a person search',
              jsonSchemaExamples: ['null'],
            }),
          ),
          Filters: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional parameter for restricting search when doing a person search (seperated by commas)',
              jsonSchemaExamples: ['null'],
            }),
          ),
          GivenName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional parameter for first name when doing a person search',
              jsonSchemaExamples: ['null'],
            }),
          ),
          LEI: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional Legal Entity Identifier for additional business identifier verification.',
              jsonSchemaExamples: ['null'],
            }),
          ),
          Locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
              jsonSchemaExamples: ['null'],
            }),
          ),
          Medialists: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional parameter for selecting only specific media lists. By default all lists are queried',
              jsonSchemaExamples: ['NMEDIA'],
            }),
          ),
          MiddleName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional parameter for middle name when doing a person search',
              jsonSchemaExamples: ['null'],
            }),
          ),
          Monitoring: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If this Pep Sanction Check should be continuesly monitored.',
                jsonSchemaExamples: [false],
              }),
          ),
          Peplists: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional parameter for selecting only specific pep lists. By default all lists are queried',
              jsonSchemaExamples: ['GOV,PEPD,SOE'],
            }),
          ),
          Region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional name of Region or State to assist in identifying matches based upon location/geography.',
              jsonSchemaExamples: ['null'],
            }),
          ),
          SmartMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Optional parameter for enabling SmartMatch to retrieve more results',
                jsonSchemaExamples: [false],
              }),
          ),
          Watchlists: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional parameter for selecting only specific watch lists. By default all lists are queried',
              jsonSchemaExamples: ['SANCTIONS,FINANCE,TERRORISM,CRIME,SMAGOV,OFAC,MEDICAL'],
            }),
          ),
          Webhook: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
              jsonSchemaExamples: ['null'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    listsChecked: Schema.String,
                    results: Schema.optionalKey(
                      Schema.Struct({
                        Excerpts: Schema.optionalKey(Schema.String),
                        ResultsURL: Schema.optionalKey(Schema.String),
                        SearchType: Schema.optionalKey(Schema.String),
                        SourceAgency: Schema.optionalKey(Schema.String),
                        SourceEntity: Schema.optionalKey(Schema.String),
                        SourceID: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                        SourceName: Schema.optionalKey(Schema.String),
                        SourceType: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    search: Schema.String,
                    status: Schema.String,
                    timestamp: Schema.suspend(
                      () =>
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    ),
                    type: Schema.String,
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.Literals(['application/json', 'application/pdf']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    availability: Schema.String,
                    category: Schema.String,
                    countryCode: Schema.String,
                    description: Schema.String,
                    hasOptions: Schema.Boolean,
                    options: Schema.Array(Schema.String),
                    price: Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                    provider: Schema.String,
                    sku: Schema.String,
                    type: Schema.String,
                  }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    countryCode: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    form: Schema.optionalKey(Schema.String),
                    method: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    price: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    sku: Schema.optionalKey(Schema.String),
                    url: Schema.String,
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ notifierId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    callback: Schema.String,
                    identity: Schema.optionalKey(Schema.String),
                    lastCallTime: Schema.suspend(
                      () =>
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    ),
                    lastResponseCode: Schema.Number.check(Schema.isInt()),
                    notifierType: Schema.String,
                    productOrderIdentity: Schema.String,
                  }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String, type: Schema.String, uri: Schema.String }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
              jsonSchemaExamples: ['null'],
            }),
          ),
          contactEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
              jsonSchemaExamples: ['null'],
            }),
          ),
          contactPhone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
              jsonSchemaExamples: ['null'],
            }),
          ),
          costConfirmation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If the concierge cost should require additional confirmation if a threshold is reached (configured on your plan)',
                jsonSchemaExamples: [false],
              }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Two letter ISO code of the country of the company',
              jsonSchemaExamples: ['null'],
            }),
          ),
          financialData: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If you want financial data of the company to be retrieved',
                jsonSchemaExamples: [false],
              }),
          ),
          historicInformation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If you want historical data of the company to be retrieved',
                jsonSchemaExamples: [false],
              }),
          ),
          informationRequirements: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Requirements on what document or information should be provided. Please be very precise',
              jsonSchemaExamples: ['null'],
            }),
          ),
          locationInvestigation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If the companies residency should be investigated',
                jsonSchemaExamples: [false],
              }),
          ),
          priority: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Priority of order: standard/express are allowed',
              jsonSchemaExamples: ['standard'],
            }),
          ),
          registerData: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'If you want register data of the company to be retrieved',
                jsonSchemaExamples: [false],
              }),
          ),
          registerNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
              jsonSchemaExamples: ['null'],
            }),
          ),
          subjectId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Kompanyid of the company you want to place the order for',
              jsonSchemaExamples: ['null'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callbackUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
              jsonSchemaExamples: ['null'],
            }),
          ),
          credits: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'Specify a maximum amount of credits which should be used. To disable use -1',
                jsonSchemaExamples: [-1],
              }),
          ),
          includeDocs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Include purchase of register document to ubo report',
                jsonSchemaExamples: [false],
              }),
          ),
          levels: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Define a threshold for different levels of crawling',
              jsonSchemaExamples: ['25,50'],
            }),
          ),
          strategy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Choose a matching strategy. Available options (FULL,LEVELS)',
              jsonSchemaExamples: ['FULL'],
            }),
          ),
          subjectId: Schema.String.annotate({
            description:
              'KYC API Id (32 byte hexid) of the company you want to place the order for',
            jsonSchemaExamples: ['null'],
          }),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, option: Schema.String, subjectId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    identity: Schema.String,
                    option: Schema.String,
                    ordered: Schema.suspend(
                      () =>
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    ),
                    owner: Schema.String,
                    price: Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                    sku: Schema.String,
                    status: Schema.String,
                    subjectId: Schema.String,
                    subjectValue: Schema.String,
                  }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      availability: Schema.optionalKey(Schema.String),
                      category: Schema.optionalKey(Schema.String),
                      countryCode: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      hasOptions: Schema.optionalKey(Schema.Boolean),
                      options: Schema.optionalKey(Schema.Array(Schema.String)),
                      price: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      provider: Schema.optionalKey(Schema.String),
                      sku: Schema.optionalKey(Schema.String),
                      type: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subjectId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String, orderId: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credits: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Specify an amount of credits which should be added to the order',
                jsonSchemaExamples: [100],
              }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      childOrders: Schema.optionalKey(Schema.Array(Schema.String)),
                      data: Schema.optionalKey(Schema.String),
                      mimeType: Schema.String,
                      productOrderId: Schema.String,
                      uri: Schema.String,
                    }),
                    Schema.Struct({
                      data: Schema.Struct({}),
                      mimeType: Schema.String,
                      productOrderId: Schema.String,
                      uri: Schema.String,
                    }),
                  ]),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country_code: Schema.optionalKey(Schema.String),
                      country_name: Schema.optionalKey(Schema.String),
                    }),
                  ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt32()),
                    fault: Schema.optionalKey(Schema.String),
                    message: Schema.String,
                    tag: Schema.String,
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(Schema.String),
                      status: Schema.optionalKey(Schema.String),
                    }),
                  ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      cost_per_unit: Schema.optionalKey(Schema.String),
                      max: Schema.optionalKey(Schema.String),
                      metric_id: Schema.optionalKey(Schema.String),
                      min: Schema.optionalKey(Schema.String),
                      sku: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    matchStatus: Schema.String,
                    name: Schema.String,
                    possibleMatch: Schema.String,
                    tin: Schema.String,
                    validationStatus: Schema.String,
                  }),
                ),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String, name: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    einResult: Schema.String,
                    matchedCompanies:
                      Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
                    tinResult: Schema.String,
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tin: Schema.String,
          name: Schema.String,
          threshold: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    matchStatus: Schema.String,
                    possibleMatch: Schema.String,
                    tin: Schema.String,
                  }),
                ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    candidate: Schema.optionalKey(
                      Schema.Array(
                        Schema.suspend(
                          () =>
                            Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                        ),
                      ),
                    ),
                    company: Schema.optionalKey(
                      Schema.suspend(
                        () =>
                          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                      ),
                    ),
                    confidenceScore: Schema.Number,
                    validationStatus: Schema.Boolean,
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'company address lines' }),
          ),
          companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
          companyNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'official company number' }),
          ),
          vatNumber: Schema.String.annotate({ description: 'VAT number to validate' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'company address lines' }),
          ),
          companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
          companyNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'official company number' }),
          ),
          vatNumber: Schema.String.annotate({ description: 'VAT number to validate' }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.optionalKey(Schema.String),
                    confirmation: Schema.optionalKey(Schema.String),
                    level: Schema.String,
                    name: Schema.optionalKey(Schema.String),
                    validationStatus: Schema.Boolean,
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'If a confirmation document should be ordered' }),
          ),
          vatNumber: Schema.String.annotate({ description: 'VAT number to validate' }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      matches: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            company: Schema.optionalKey(
                              Schema.suspend(
                                () =>
                                  Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                              ),
                            ),
                            vat: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      searchterm_address: Schema.optionalKey(Schema.String),
                      searchterm_country: Schema.optionalKey(Schema.String),
                      searchterm_name: Schema.optionalKey(Schema.String),
                      timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      ['validationStatus', 'level'].every((key) => key in input),
                    ),
                  ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Company address',
              jsonSchemaExamples: ['null'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Company name',
            jsonSchemaExamples: ['null'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
