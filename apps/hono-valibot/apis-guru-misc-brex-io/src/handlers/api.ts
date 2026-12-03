import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/company/announcement/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/deepsearch/isin',
    sValidator(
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
    sValidator('param', v.object({ number: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    sValidator('param', v.object({ country: v.string(), number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/monitoring/changeTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/company/monitoring/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/monitoring/list/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/notification/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/notification/list/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/register/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'form',
      v.object({ callbackUrl: v.pipe(v.string(), v.description('Callback URL')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    sValidator('param', v.object({ country: v.string(), name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string(), number: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ id: v.string(), country: v.string() })),
    sValidator('query', v.partial(v.object({ lang: v.picklist(['', 'OG', 'EN']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/:dataset',
    sValidator(
      'param',
      v.object({ id: v.string(), dataset: v.picklist(['', 'mini', 'master', 'full', 'refresh']) }),
    ),
    sValidator(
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
    sValidator('query', v.object({ ein: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    sValidator('query', v.object({ ein: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/lookup',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
      'form',
      v.object({
        companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
        companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
        nifNumber: v.pipe(v.string(), v.description('NIF number to validate')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/pepsanction/monitor/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ type: v.picklist(['', 'B', 'P']), search: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.picklist(['application/json', 'application/pdf']), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/availability/:sku/:subjectId',
    sValidator('param', v.object({ sku: v.string(), subjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/catalog/:country',
    sValidator('param', v.object({ country: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    sValidator('param', v.object({ notifierId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    sValidator('param', v.object({ orderId: v.string(), type: v.string(), uri: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/concierge',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ sku: v.string(), option: v.string(), subjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    sValidator('param', v.object({ sku: v.string(), subjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/search/:subjectId',
    sValidator('param', v.object({ subjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/status/:orderId',
    sValidator('param', v.object({ orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    sValidator('param', v.object({ action: v.string(), orderId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/health', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/pricelist', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tin-verification/basic-check',
    sValidator('query', v.object({ tin: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    sValidator(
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
    sValidator('query', v.object({ tin: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ country: v.string() })),
    sValidator(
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
