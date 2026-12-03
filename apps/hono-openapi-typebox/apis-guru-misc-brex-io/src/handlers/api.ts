import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      countryCode: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      registrationNumber: Type.Optional(Type.String()),
                      structured: Type.Optional(Type.String()),
                      text: Type.Optional(Type.String()),
                      time: Type.Optional(Type.String({ format: 'date' })),
                      type: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      isin: Type.Optional(Type.String()),
                      listings: Type.Optional(
                        Type.Array(
                          Type.Object({
                            additionalSecurityType: Type.Optional(Type.String()),
                            exchCode: Type.Optional(Type.String()),
                            identifier: Type.Optional(Type.String()),
                            marketSector: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                            securityDescription: Type.Optional(Type.String()),
                            securityType: Type.Optional(Type.String()),
                            shareClassId: Type.Optional(Type.String()),
                            stockId: Type.Optional(Type.String()),
                            symbol: Type.Optional(Type.String()),
                          }),
                        ),
                      ),
                      validIsin: Type.Optional(Type.Boolean()),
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
      toStandardSchemaV1(
        Type.Object({
          isin: Type.Optional(
            Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    company: Type.Optional(
                      Type.Object({
                        address: Type.Optional(Type.Array(Type.String())),
                        country: Type.String(),
                        dateOfIncorporation: Type.Optional(Type.String()),
                        extraData: Type.Optional(Type.Object({})),
                        formattedAddress: Type.Optional(Type.Array(Type.String())),
                        id: Type.String(),
                        legalForm: Type.Optional(Type.String()),
                        managingDirectors: Type.Optional(Type.Array(Type.String())),
                        name: Type.String(),
                        registrationNumber: Type.String(),
                        requestTime: Type.Optional(Type.Integer()),
                        secretaries: Type.Optional(Type.Array(Type.String())),
                        sicNaceCodes: Type.Optional(Type.Array(Type.String())),
                        status: Type.Optional(Type.String()),
                      }),
                    ),
                    current_page: Type.Optional(Type.Integer()),
                    isins: Type.Optional(Type.Array(Type.String())),
                    last_page: Type.Optional(Type.Integer()),
                    lei: Type.Optional(Type.String()),
                    next_page: Type.Optional(Type.String()),
                    total_num_isins: Type.Optional(Type.Integer()),
                    validLei: Type.Optional(Type.Boolean()),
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
    validator('param', toStandardSchemaV1(Type.Object({ number: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(Type.Object({ country: Type.String(), name: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ country: Type.String(), number: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          callbackUrl: Type.String({ description: 'Callback URL' }),
          changeType: Type.String({ description: 'ChangeType to monitor' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      callbackCount: Type.Optional(Type.Integer()),
                      callbackUrl: Type.Optional(Type.String()),
                      created: Type.Optional(
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      ),
                      monitorStatus: Type.Optional(Type.String()),
                      notificationId: Type.Optional(Type.String()),
                      subjectId: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({ monitorStatus: Type.String(), notificationId: Type.String() }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ callbackUrl: Type.String({ description: 'Callback URL' }) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      address: Type.Optional(Type.Array(Type.String())),
                      country: Type.Optional(Type.String()),
                      dateOfIncorporation: Type.Optional(Type.String()),
                      extraData: Type.Optional(Type.Object({})),
                      formattedAddress: Type.Optional(Type.Array(Type.String())),
                      id: Type.Optional(Type.String()),
                      legalForm: Type.Optional(Type.String()),
                      managingDirectors: Type.Optional(Type.Array(Type.String())),
                      name: Type.Optional(Type.String()),
                      registrationNumber: Type.Optional(Type.String()),
                      requestTime: Type.Optional(Type.Integer()),
                      secretaries: Type.Optional(Type.Array(Type.String())),
                      sicNaceCodes: Type.Optional(Type.Array(Type.String())),
                      status: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ country: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(Type.Object({ country: Type.String(), number: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          address: Type.Optional(
            Type.String({ description: 'Company address (or address partial)' }),
          ),
          name: Type.Optional(Type.String({ description: 'Company name' })),
          number: Type.Optional(Type.String({ description: 'Company registration number' })),
          phone: Type.Optional(Type.String({ description: 'Company contact phone number' })),
          url: Type.Optional(Type.String({ description: 'Company url' })),
          vat: Type.Optional(Type.String({ description: 'Company VAT number' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          data: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), country: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Optional(
            Type.Union([Type.Literal(''), Type.Literal('OG'), Type.Literal('EN')]),
          ),
        }),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          dataset: Type.Union([
            Type.Literal(''),
            Type.Literal('mini'),
            Type.Literal('master'),
            Type.Literal('full'),
            Type.Literal('refresh'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          check_stock_listing: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lang: Type.Optional(
            Type.Union([
              Type.Literal(''),
              Type.Literal('EN'),
              Type.Literal('ES'),
              Type.Literal('FR'),
            ]),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    confidence_score: Type.String(),
                    confidence_score_explanation: Type.String(),
                    dba_score: Type.String(),
                    dba_score_explanation: Type.String(),
                    ein: Type.String(),
                    irs_score: Type.String(),
                    irs_score_explanation: Type.String(),
                    timestamp: Type.Number(),
                    validationStatus: Type.Boolean(),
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
    validator('query', toStandardSchemaV1(Type.Object({ ein: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    ein: Type.String(),
                    matched_ein_companies:
                      Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
                    timestamp: Type.Number(),
                    validationStatus: Type.Boolean(),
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
    validator('query', toStandardSchemaV1(Type.Object({ ein: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    matched_ein_companies: Type.Optional(
                      Type.Array(
                        Type.Object({
                          address: Type.Optional(Type.Array(Type.String())),
                          company_score: Type.Optional(Type.Number()),
                          company_score_explanation: Type.Optional(Type.String()),
                          confidence_score: Type.Optional(Type.Number()),
                          confidence_score_explanation: Type.Optional(Type.String()),
                          dba_score: Type.Optional(Type.String()),
                          dba_score_explanation: Type.Optional(Type.String()),
                          ein: Type.Optional(Type.String()),
                          formattedAddress: Type.Optional(Type.Array(Type.String())),
                          irs_score: Type.Optional(Type.String()),
                          irs_score_explanation: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          provided_status: Type.Optional(Type.String()),
                          provided_status_explanation: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    searchterm_name: Type.String(),
                    searchterm_state: Type.String(),
                    searchterm_zip: Type.String(),
                    tight_search: Type.Boolean(),
                    timestamp: Type.Number(),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          state: Type.Optional(Type.String()),
          zip: Type.Optional(Type.String()),
          tight: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ valid: Type.Boolean() }))),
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
      toStandardSchemaV1(
        Type.Object({
          ibanNumber: Type.String({
            description: 'IBAN number to validate',
            examples: ['AT483200000012345864'],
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
      toStandardSchemaV1(
        Type.Object({
          ibanNumber: Type.String({
            description: 'IBAN number to validate',
            examples: ['AT483200000012345864'],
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
                toStandardSchemaV1(
                  Type.Object({
                    companyName: Type.Optional(Type.String()),
                    confidenceScore: Type.Number(),
                    nifNumber: Type.Number(),
                    validationStatus: Type.Boolean(),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
          companyName: Type.Optional(Type.String({ description: 'Company name' })),
          nifNumber: Type.String({ description: 'NIF number to validate' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    activity: Type.Optional(Type.Object({})),
                    address: Type.Optional(Type.String()),
                    capital: Type.Optional(Type.Number()),
                    companyName: Type.Optional(Type.String()),
                    confidenceScore: Type.Number(),
                    currency: Type.Optional(Type.String()),
                    email: Type.Optional(Type.String()),
                    fax: Type.Optional(Type.String()),
                    geo: Type.Optional(Type.String()),
                    legalType: Type.Optional(Type.String()),
                    nifNumber: Type.Number(),
                    phone: Type.Optional(Type.String()),
                    status: Type.Optional(Type.Object({})),
                    validationStatus: Type.Boolean(),
                    website: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
          companyName: Type.Optional(Type.String({ description: 'Company name' })),
          nifNumber: Type.String({ description: 'NIF number to validate' }),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      active: Type.Optional(Type.Boolean()),
                      caseId: Type.Optional(Type.String()),
                      created: Type.Optional(
                        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                      ),
                      identifier: Type.Optional(Type.String()),
                      structured: Type.Optional(Type.String()),
                      updated: Type.Optional(Type.String()),
                      webhook: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    active: Type.Optional(Type.Boolean()),
                    caseId: Type.Optional(Type.String()),
                    created: Type.Optional(
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    ),
                    identifier: Type.Optional(Type.String()),
                    structured: Type.Optional(Type.String()),
                    updated: Type.Optional(Type.String()),
                    webhook: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Webhook: Type.Optional(
            Type.String({
              description:
                'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
              examples: ['null'],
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal(''), Type.Literal('B'), Type.Literal('P')]),
          search: Type.String(),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Aliases: Type.Optional(
            Type.String({
              description:
                'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
              examples: ['null'],
            }),
          ),
          Country: Type.Optional(
            Type.String({
              description:
                'Optional name of Country to assist in identifying matches based upon location/geography.',
              examples: ['null'],
            }),
          ),
          DOB: Type.Optional(
            Type.String({
              description: 'Optional parameter for date of birth name when doing a person search',
              examples: ['null'],
            }),
          ),
          FamilyName: Type.Optional(
            Type.String({
              description: 'Optional parameter for last name when doing a person search',
              examples: ['null'],
            }),
          ),
          Filters: Type.Optional(
            Type.String({
              description:
                'Optional parameter for restricting search when doing a person search (seperated by commas)',
              examples: ['null'],
            }),
          ),
          GivenName: Type.Optional(
            Type.String({
              description: 'Optional parameter for first name when doing a person search',
              examples: ['null'],
            }),
          ),
          LEI: Type.Optional(
            Type.String({
              description:
                'Optional Legal Entity Identifier for additional business identifier verification.',
              examples: ['null'],
            }),
          ),
          Locale: Type.Optional(
            Type.String({
              description:
                'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
              examples: ['null'],
            }),
          ),
          Medialists: Type.Optional(
            Type.String({
              description:
                'Optional parameter for selecting only specific media lists. By default all lists are queried',
              examples: ['NMEDIA'],
            }),
          ),
          MiddleName: Type.Optional(
            Type.String({
              description: 'Optional parameter for middle name when doing a person search',
              examples: ['null'],
            }),
          ),
          Monitoring: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Peplists: Type.Optional(
            Type.String({
              description:
                'Optional parameter for selecting only specific pep lists. By default all lists are queried',
              examples: ['GOV,PEPD,SOE'],
            }),
          ),
          Region: Type.Optional(
            Type.String({
              description:
                'Optional name of Region or State to assist in identifying matches based upon location/geography.',
              examples: ['null'],
            }),
          ),
          SmartMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Watchlists: Type.Optional(
            Type.String({
              description:
                'Optional parameter for selecting only specific watch lists. By default all lists are queried',
              examples: ['SANCTIONS,FINANCE,TERRORISM,CRIME,SMAGOV,OFAC,MEDICAL'],
            }),
          ),
          Webhook: Type.Optional(
            Type.String({
              description:
                'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
              examples: ['null'],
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
                toStandardSchemaV1(
                  Type.Object({
                    listsChecked: Type.String(),
                    results: Type.Optional(
                      Type.Object({
                        Excerpts: Type.Optional(Type.String()),
                        ResultsURL: Type.Optional(Type.String()),
                        SearchType: Type.Optional(Type.String()),
                        SourceAgency: Type.Optional(Type.String()),
                        SourceEntity: Type.Optional(Type.String()),
                        SourceID: Type.Optional(Type.Integer()),
                        SourceName: Type.Optional(Type.String()),
                        SourceType: Type.Optional(Type.String()),
                      }),
                    ),
                    search: Type.String(),
                    status: Type.String(),
                    timestamp:
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    type: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union([Type.Literal('application/json'), Type.Literal('application/pdf')], {
              default: 'application/json',
            }),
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
                toStandardSchemaV1(
                  Type.Object({
                    availability: Type.String(),
                    category: Type.String(),
                    countryCode: Type.String(),
                    description: Type.String(),
                    hasOptions: Type.Boolean(),
                    options: Type.Array(Type.String()),
                    price: Type.Number(),
                    provider: Type.String(),
                    sku: Type.String(),
                    type: Type.String(),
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
      toStandardSchemaV1(Type.Object({ sku: Type.String(), subjectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    countryCode: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    form: Type.Optional(Type.String()),
                    method: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    price: Type.Optional(Type.Number()),
                    sku: Type.Optional(Type.String()),
                    url: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ notifierId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    callback: Type.String(),
                    identity: Type.Optional(Type.String()),
                    lastCallTime:
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    lastResponseCode: Type.Integer(),
                    notifierType: Type.String(),
                    productOrderIdentity: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({ orderId: Type.String(), type: Type.String(), uri: Type.String() }),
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
      toStandardSchemaV1(
        Type.Object({
          companyName: Type.Optional(
            Type.String({
              description:
                'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
              examples: ['null'],
            }),
          ),
          contactEmail: Type.Optional(
            Type.String({
              description:
                'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
              examples: ['null'],
            }),
          ),
          contactPhone: Type.Optional(
            Type.String({
              description:
                'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
              examples: ['null'],
            }),
          ),
          costConfirmation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          country: Type.Optional(
            Type.String({
              description: 'Two letter ISO code of the country of the company',
              examples: ['null'],
            }),
          ),
          financialData: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          historicInformation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          informationRequirements: Type.Optional(
            Type.String({
              description:
                'Requirements on what document or information should be provided. Please be very precise',
              examples: ['null'],
            }),
          ),
          locationInvestigation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          priority: Type.Optional(
            Type.String({
              description: 'Priority of order: standard/express are allowed',
              examples: ['standard'],
            }),
          ),
          registerData: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          registerNumber: Type.Optional(
            Type.String({
              description:
                'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
              examples: ['null'],
            }),
          ),
          subjectId: Type.Optional(
            Type.String({
              description: 'Kompanyid of the company you want to place the order for',
              examples: ['null'],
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
      toStandardSchemaV1(
        Type.Object({
          callbackUrl: Type.Optional(
            Type.String({
              description:
                'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
              examples: ['null'],
            }),
          ),
          credits: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          includeDocs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          levels: Type.Optional(
            Type.String({
              description: 'Define a threshold for different levels of crawling',
              examples: ['25,50'],
            }),
          ),
          strategy: Type.Optional(
            Type.String({
              description: 'Choose a matching strategy. Available options (FULL,LEVELS)',
              examples: ['FULL'],
            }),
          ),
          subjectId: Type.String({
            description:
              'KYC API Id (32 byte hexid) of the company you want to place the order for',
            examples: ['null'],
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
      toStandardSchemaV1(
        Type.Object({ sku: Type.String(), option: Type.String(), subjectId: Type.String() }),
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
                toStandardSchemaV1(
                  Type.Object({
                    identity: Type.String(),
                    option: Type.String(),
                    ordered:
                      Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
                    owner: Type.String(),
                    price: Type.Number(),
                    sku: Type.String(),
                    status: Type.String(),
                    subjectId: Type.String(),
                    subjectValue: Type.String(),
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
      toStandardSchemaV1(Type.Object({ sku: Type.String(), subjectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      availability: Type.Optional(Type.String()),
                      category: Type.Optional(Type.String()),
                      countryCode: Type.Optional(Type.String()),
                      description: Type.Optional(Type.String()),
                      hasOptions: Type.Optional(Type.Boolean()),
                      options: Type.Optional(Type.Array(Type.String())),
                      price: Type.Optional(Type.Number()),
                      provider: Type.Optional(Type.String()),
                      sku: Type.Optional(Type.String()),
                      type: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ subjectId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ action: Type.String(), orderId: Type.String() })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          credits: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      childOrders: Type.Optional(Type.Array(Type.String())),
                      data: Type.Optional(Type.String()),
                      mimeType: Type.String(),
                      productOrderId: Type.String(),
                      uri: Type.String(),
                    }),
                    Type.Object({
                      data: Type.Object({}),
                      mimeType: Type.String(),
                      productOrderId: Type.String(),
                      uri: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ orderId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      country_code: Type.Optional(Type.String()),
                      country_name: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    fault: Type.Optional(Type.String()),
                    message: Type.String(),
                    tag: Type.String(),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(Type.String()),
                      status: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      cost_per_unit: Type.Optional(Type.String()),
                      max: Type.Optional(Type.String()),
                      metric_id: Type.Optional(Type.String()),
                      min: Type.Optional(Type.String()),
                      sku: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    matchStatus: Type.String(),
                    name: Type.String(),
                    possibleMatch: Type.String(),
                    tin: Type.String(),
                    validationStatus: Type.String(),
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
      toStandardSchemaV1(Type.Object({ tin: Type.String(), name: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    einResult: Type.String(),
                    matchedCompanies:
                      Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
                    tinResult: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({
          tin: Type.String(),
          name: Type.String(),
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    matchStatus: Type.String(),
                    possibleMatch: Type.String(),
                    tin: Type.String(),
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
    validator('query', toStandardSchemaV1(Type.Object({ tin: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    candidate: Type.Optional(
                      Type.Array(
                        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                      ),
                    ),
                    company: Type.Optional(
                      Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                    ),
                    confidenceScore: Type.Number(),
                    validationStatus: Type.Boolean(),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
          companyName: Type.Optional(Type.String({ description: 'Company name' })),
          companyNumber: Type.Optional(Type.String({ description: 'official company number' })),
          vatNumber: Type.String({ description: 'VAT number to validate' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
          companyName: Type.Optional(Type.String({ description: 'Company name' })),
          companyNumber: Type.Optional(Type.String({ description: 'official company number' })),
          vatNumber: Type.String({ description: 'VAT number to validate' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    address: Type.Optional(Type.String()),
                    confirmation: Type.Optional(Type.String()),
                    level: Type.String(),
                    name: Type.Optional(Type.String()),
                    validationStatus: Type.Boolean(),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          confirmation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          vatNumber: Type.String({ description: 'VAT number to validate' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    matches: Type.Optional(
                      Type.Array(
                        Type.Object({
                          company: Type.Optional(
                            Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                          ),
                          vat: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    searchterm_address: Type.Optional(Type.String()),
                    searchterm_country: Type.Optional(Type.String()),
                    searchterm_name: Type.Optional(Type.String()),
                    timestamp: Type.Optional(Type.Integer()),
                    validationStatus: Type.Unknown(),
                    level: Type.Unknown(),
                  }),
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
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          address: Type.Optional(
            Type.String({ description: 'Company address', examples: ['null'] }),
          ),
          name: Type.String({ description: 'Company name', examples: ['null'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
