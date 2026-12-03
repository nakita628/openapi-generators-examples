import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/company/announcement/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/deepsearch/isin',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/monitoring/changeTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/company/monitoring/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/monitoring/list/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/notification/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/notification/list/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/register/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ callbackUrl: Schema.String.annotate({ description: 'Callback URL' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, number: Schema.String })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.optionalKey(Schema.Literals(['', 'OG', 'EN'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/:dataset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataset: Schema.Literals(['', 'mini', 'master', 'full', 'refresh']),
        }),
      ),
    ),
    sValidator(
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
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/lookup',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
  .get('/api/v1/pepsanction/monitor/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['', 'B', 'P']), search: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/catalog/:country',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ notifierId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String, type: Schema.String, uri: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/concierge',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, option: Schema.String, subjectId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/search/:subjectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subjectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/status/:orderId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String, orderId: Schema.String })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/health', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/pricelist', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tin-verification/basic-check',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    sValidator(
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
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String }))),
    sValidator(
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
