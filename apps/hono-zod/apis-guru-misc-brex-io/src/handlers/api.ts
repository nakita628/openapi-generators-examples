import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/company/announcement/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/deepsearch/isin',
    sValidator(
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
    sValidator('param', z.object({ number: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ country: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    sValidator('param', z.object({ country: z.string(), number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/monitoring/changeTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/company/monitoring/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/monitoring/list/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/notification/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/notification/list/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/register/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('form', z.object({ callbackUrl: z.string().meta({ description: 'Callback URL' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    sValidator('param', z.object({ country: z.string(), name: z.string() })),
    sValidator('query', z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/number/:country/:number',
    sValidator('param', z.object({ country: z.string(), number: z.string() })),
    sValidator('query', z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/search/:country',
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string(), country: z.string() })),
    sValidator('query', z.object({ lang: z.enum(['', 'OG', 'EN']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/:dataset',
    sValidator(
      'param',
      z.object({ id: z.string(), dataset: z.enum(['', 'mini', 'master', 'full', 'refresh']) }),
    ),
    sValidator(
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
    sValidator('query', z.object({ ein: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    sValidator('query', z.object({ ein: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/lookup',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
      'form',
      z.object({
        companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
        companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
        nifNumber: z.string().meta({ description: 'NIF number to validate' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/pepsanction/monitor/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ type: z.enum(['', 'B', 'P']), search: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ sku: z.string(), subjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/catalog/:country',
    sValidator('param', z.object({ country: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    sValidator('param', z.object({ notifierId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    sValidator('param', z.object({ orderId: z.string(), type: z.string(), uri: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/concierge',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ sku: z.string(), option: z.string(), subjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    sValidator('param', z.object({ sku: z.string(), subjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/search/:subjectId',
    sValidator('param', z.object({ subjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/status/:orderId',
    sValidator('param', z.object({ orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    sValidator('param', z.object({ action: z.string(), orderId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/health', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/pricelist', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tin-verification/basic-check',
    sValidator('query', z.object({ tin: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    sValidator(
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
    sValidator('query', z.object({ tin: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ country: z.string() })),
    sValidator(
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
