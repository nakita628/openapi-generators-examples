import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/company/announcement/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/deepsearch/isin',
    tbValidator(
      'form',
      Type.Object({
        isin: Type.Optional(
          Type.String({
            description: 'A list of ISIN numbers seperated by comma (maximum) is 100',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/lei/:number',
    tbValidator('param', Type.Object({ number: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/name/:country/:name',
    tbValidator('param', Type.Object({ country: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    tbValidator('param', Type.Object({ country: Type.String(), number: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/monitoring/changeTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/company/monitoring/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/monitoring/list/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        callbackUrl: Type.String({ description: 'Callback URL' }),
        changeType: Type.String({ description: 'ChangeType to monitor' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/unregister/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/notification/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/notification/list/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/register/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('form', Type.Object({ callbackUrl: Type.String({ description: 'Callback URL' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    tbValidator('param', Type.Object({ country: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/number/:country/:number',
    tbValidator('param', Type.Object({ country: Type.String(), number: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/search/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/announcements',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/super/:country',
    tbValidator('param', Type.Object({ id: Type.String(), country: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Optional(Type.Union([Type.Literal(''), Type.Literal('OG'), Type.Literal('EN')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/:dataset',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/basic-check',
    tbValidator('query', Type.Object({ ein: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    tbValidator('query', Type.Object({ ein: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/lookup',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/iban-verification/check-iban',
    tbValidator(
      'form',
      Type.Object({
        ibanNumber: Type.String({
          description: 'IBAN number to validate',
          examples: ['AT483200000012345864'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/iban-verification/comprehensive-check-iban',
    tbValidator(
      'form',
      Type.Object({
        ibanNumber: Type.String({
          description: 'IBAN number to validate',
          examples: ['AT483200000012345864'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nif-verification/basic-check/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
        companyName: Type.Optional(Type.String({ description: 'Company name' })),
        nifNumber: Type.String({ description: 'NIF number to validate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nif-verification/comprehensive-check/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
        companyName: Type.Optional(Type.String({ description: 'Company name' })),
        nifNumber: Type.String({ description: 'NIF number to validate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/pepsanction/monitor/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/order/:type/:search',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([Type.Literal(''), Type.Literal('B'), Type.Literal('P')]),
        search: Type.String(),
      }),
    ),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/pepsanction/retrieve/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('application/pdf')], {
            default: 'application/json',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/availability/:sku/:subjectId',
    tbValidator('param', Type.Object({ sku: Type.String(), subjectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/catalog/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    tbValidator('param', Type.Object({ notifierId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    tbValidator(
      'param',
      Type.Object({ orderId: Type.String(), type: Type.String(), uri: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/concierge',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/ubo',
    tbValidator(
      'form',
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
          description: 'KYC API Id (32 byte hexid) of the company you want to place the order for',
          examples: ['null'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:option/:subjectId',
    tbValidator(
      'param',
      Type.Object({ sku: Type.String(), option: Type.String(), subjectId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    tbValidator('param', Type.Object({ sku: Type.String(), subjectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/search/:subjectId',
    tbValidator('param', Type.Object({ subjectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/status/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    tbValidator('param', Type.Object({ action: Type.String(), orderId: Type.String() })),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/:orderId',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/health', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/pricelist', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tin-verification/basic-check',
    tbValidator('query', Type.Object({ tin: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/name-lookup',
    tbValidator('query', Type.Object({ tin: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
        companyName: Type.Optional(Type.String({ description: 'Company name' })),
        companyNumber: Type.Optional(Type.String({ description: 'official company number' })),
        vatNumber: Type.String({ description: 'VAT number to validate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/comprehensive-check/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        companyAddress: Type.Optional(Type.String({ description: 'company address lines' })),
        companyName: Type.Optional(Type.String({ description: 'Company name' })),
        companyNumber: Type.Optional(Type.String({ description: 'official company number' })),
        vatNumber: Type.String({ description: 'VAT number to validate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/leveltwo-check/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/lookup/:country',
    tbValidator('param', Type.Object({ country: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        address: Type.Optional(Type.String({ description: 'Company address', examples: ['null'] })),
        name: Type.String({ description: 'Company name', examples: ['null'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
