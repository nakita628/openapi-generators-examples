import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/v1/company/announcement/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/company/deepsearch/isin',
    sValidator(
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
    sValidator('param', type({ number: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/deepsearch/number/:country/:number',
    sValidator('param', type({ country: 'string', number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/monitoring/changeTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/company/monitoring/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/monitoring/list/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/monitoring/register/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/company/notification/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company/notification/list/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/register/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('form', type({ callbackUrl: type('string').describe('Callback URL') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/company/notification/unregister/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/name/:country/:name',
    sValidator('param', type({ country: 'string', name: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string', number: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string' })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    sValidator('param', type({ id: 'string', country: 'string' })),
    sValidator('query', type({ 'lang?': "'' | 'OG' | 'EN'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/:id/:dataset',
    sValidator(
      'param',
      type({ id: 'string', dataset: "'' | 'mini' | 'master' | 'full' | 'refresh'" }),
    ),
    sValidator(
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
    sValidator('query', type({ ein: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/comprehensive-check',
    sValidator('query', type({ ein: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ein-verification/lookup',
    sValidator(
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
    sValidator('form', type({ ibanNumber: type('string').describe('IBAN number to validate') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/iban-verification/comprehensive-check-iban',
    sValidator('form', type({ ibanNumber: type('string').describe('IBAN number to validate') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nif-verification/basic-check/:country',
    sValidator('param', type({ country: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string' })),
    sValidator(
      'form',
      type({
        'companyAddress?': type('string').describe('company address lines'),
        'companyName?': type('string').describe('Company name'),
        nifNumber: type('string').describe('NIF number to validate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/pepsanction/monitor/list', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/pepsanction/monitor/unregister/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/pepsanction/monitor/update/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    sValidator('param', type({ type: "'' | 'B' | 'P'", search: 'string' })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'accept?': "'application/json' | 'application/pdf'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/availability/:sku/:subjectId',
    sValidator('param', type({ sku: 'string', subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/catalog/:country',
    sValidator('param', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/notifier/:notifierId',
    sValidator('param', type({ notifierId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/notifier/:orderId/:type/:uri',
    sValidator('param', type({ orderId: 'string', type: 'string', uri: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/concierge',
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ sku: 'string', option: 'string', subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/order/:sku/:subjectId',
    sValidator('param', type({ sku: 'string', subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/search/:subjectId',
    sValidator('param', type({ subjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/product/status/:orderId',
    sValidator('param', type({ orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/product/update/:action/:orderId',
    sValidator('param', type({ action: 'string', orderId: 'string' })),
    sValidator(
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
  .get('/api/v1/product/:orderId', sValidator('param', type({ orderId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/health', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/pricelist', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tin-verification/basic-check',
    sValidator('query', type({ tin: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tin-verification/comprehensive-check',
    sValidator(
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
    sValidator('query', type({ tin: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/vat-verification/basic-check/:country',
    sValidator('param', type({ country: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string' })),
    sValidator(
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
    sValidator('param', type({ country: 'string' })),
    sValidator(
      'form',
      type({
        'address?': type('string').describe('Company address'),
        name: type('string').describe('Company name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
