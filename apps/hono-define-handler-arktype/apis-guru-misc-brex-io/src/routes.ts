import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserKeySecurityScheme = { in: 'header', name: 'user_key', type: 'apiKey' }

export const getApiV1CompanyAnnouncementIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const postApiV1CompanyDeepsearchIsinHandler = defineHandler({
  form: {
    '~standard': type({
      'isin?': type('string').describe(
        'A list of ISIN numbers seperated by comma (maximum) is 100',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getApiV1CompanyDeepsearchLeiNumberHandler = defineHandler({
  param: { '~standard': type({ number: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
      'total_num_isins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'validLei?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1CompanyDeepsearchNameCountryNameHandler = defineHandler({
  param: { '~standard': type({ country: 'string', name: 'string' })['~standard'] },
})

export const getApiV1CompanyDeepsearchNumberCountryNumberHandler = defineHandler({
  param: { '~standard': type({ country: 'string', number: 'string' })['~standard'] },
})

export const getApiV1CompanyMonitoringChangeTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiV1CompanyMonitoringListHandler = defineHandler({})

export const getApiV1CompanyMonitoringListIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV1CompanyMonitoringRegisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      callbackUrl: type('string').describe('Callback URL'),
      changeType: type('string').describe('ChangeType to monitor'),
    })['~standard'],
  },
})

export const postApiV1CompanyMonitoringUnregisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1CompanyNotificationListHandler = defineHandler({})

export const getApiV1CompanyNotificationListIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'callbackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'callbackUrl?': 'string',
        'created?':
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
        'monitorStatus?': 'string',
        'notificationId?': 'string',
        'subjectId?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const postApiV1CompanyNotificationRegisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({ callbackUrl: type('string').describe('Callback URL') })['~standard'],
  },
  response: {
    '~standard': type({ monitorStatus: 'string', notificationId: 'string' })['~standard'],
  },
})

export const postApiV1CompanyNotificationUnregisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1CompanySearchNameCountryNameHandler = defineHandler({
  param: { '~standard': type({ country: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getApiV1CompanySearchNumberCountryNumberHandler = defineHandler({
  param: { '~standard': type({ country: 'string', number: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postApiV1CompanySearchCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'address?': type('string').describe('Company address (or address partial)'),
      'name?': type('string').describe('Company name'),
      'number?': type('string').describe('Company registration number'),
      'phone?': type('string').describe('Company contact phone number'),
      'url?': type('string').describe('Company url'),
      'vat?': type('string').describe('Company VAT number'),
    })['~standard'],
  },
})

export const getApiV1CompanyIdAnnouncementsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiV1CompanyIdSuperCountryHandler = defineHandler({
  param: { '~standard': type({ id: 'string', country: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': "'' | 'OG' | 'EN'" })['~standard'] },
})

export const getApiV1CompanyIdDatasetHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', dataset: "'' | 'mini' | 'master' | 'full' | 'refresh'" })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'check_stock_listing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang?': "'' | 'EN' | 'ES' | 'FR'",
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany[
        '~standard'
      ],
  },
})

export const getApiV1EinVerificationBasicCheckHandler = defineHandler({
  query: { '~standard': type({ ein: 'string' })['~standard'] },
  response: {
    '~standard': type({
      confidence_score: 'string',
      confidence_score_explanation: 'string',
      dba_score: 'string',
      dba_score_explanation: 'string',
      ein: 'string',
      irs_score: 'string',
      irs_score_explanation: 'string',
      timestamp: 'number',
      validationStatus: 'boolean',
    })['~standard'],
  },
})

export const getApiV1EinVerificationComprehensiveCheckHandler = defineHandler({
  query: { '~standard': type({ ein: 'string' })['~standard'] },
  response: {
    '~standard': type({
      ein: 'string',
      matched_ein_companies:
        Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
      timestamp: 'number',
      validationStatus: 'boolean',
    })['~standard'],
  },
})

export const getApiV1EinVerificationLookupHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      'state?': 'string',
      'zip?': 'string',
      'tight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiV1IbanVerificationCheckIbanHandler = defineHandler({
  form: {
    '~standard': type({ ibanNumber: type('string').describe('IBAN number to validate') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ valid: 'boolean' })['~standard'] },
})

export const postApiV1IbanVerificationComprehensiveCheckIbanHandler = defineHandler({
  form: {
    '~standard': type({ ibanNumber: type('string').describe('IBAN number to validate') })[
      '~standard'
    ],
  },
  response: {
    '~standard':
      Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const postApiV1NifVerificationBasicCheckCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'companyAddress?': type('string').describe('company address lines'),
      'companyName?': type('string').describe('Company name'),
      nifNumber: type('string').describe('NIF number to validate'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'companyName?': 'string',
      confidenceScore: 'number',
      nifNumber: 'number',
      validationStatus: 'boolean',
    })['~standard'],
  },
})

export const postApiV1NifVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'companyAddress?': type('string').describe('company address lines'),
      'companyName?': type('string').describe('Company name'),
      nifNumber: type('string').describe('NIF number to validate'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiV1PepsanctionMonitorListHandler = defineHandler({
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const postApiV1PepsanctionMonitorUnregisterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postApiV1PepsanctionMonitorUpdateIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Webhook?': type('string').describe(
        'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'active?': 'boolean',
      'caseId?': 'string',
      'created?':
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      'identifier?': 'string',
      'structured?': 'string',
      'updated?': 'string',
      'webhook?': 'string',
    })['~standard'],
  },
})

export const postApiV1PepsanctionOrderTypeSearchHandler = defineHandler({
  param: { '~standard': type({ type: "'' | 'B' | 'P'", search: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiV1PepsanctionRetrieveIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'accept?': "'application/json' | 'application/pdf'" })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getApiV1ProductAvailabilitySkuSubjectIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', subjectId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      availability: 'string',
      category: 'string',
      countryCode: 'string',
      description: 'string',
      hasOptions: 'boolean',
      options: 'string[]',
      price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      provider: 'string',
      sku: 'string',
      type: 'string',
    })['~standard'],
  },
})

export const getApiV1ProductCatalogCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'countryCode?': 'string',
      'description?': 'string',
      'form?': 'string',
      'method?': 'string',
      'name?': 'string',
      'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'sku?': 'string',
      url: 'string',
    })['~standard'],
  },
})

export const getApiV1ProductNotifierNotifierIdHandler = defineHandler({
  param: { '~standard': type({ notifierId: 'string' })['~standard'] },
})

export const postApiV1ProductNotifierOrderIdTypeUriHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string', type: 'string', uri: 'string' })['~standard'] },
  response: {
    '~standard': type({
      callback: 'string',
      'identity?': 'string',
      lastCallTime:
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      lastResponseCode: 'number.integer',
      notifierType: 'string',
      productOrderIdentity: 'string',
    })['~standard'],
  },
})

export const postApiV1ProductOrderConciergeHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiV1ProductOrderUboHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiV1ProductOrderSkuOptionSubjectIdHandler = defineHandler({
  param: {
    '~standard': type({ sku: 'string', option: 'string', subjectId: 'string' })['~standard'],
  },
})

export const postApiV1ProductOrderSkuSubjectIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', subjectId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      identity: 'string',
      option: 'string',
      ordered:
        Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
      owner: 'string',
      price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      sku: 'string',
      status: 'string',
      subjectId: 'string',
      subjectValue: 'string',
    })['~standard'],
  },
})

export const getApiV1ProductSearchSubjectIdHandler = defineHandler({
  param: { '~standard': type({ subjectId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'availability?': 'string',
        'category?': 'string',
        'countryCode?': 'string',
        'description?': 'string',
        'hasOptions?': 'boolean',
        'options?': 'string[]',
        'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'provider?': 'string',
        'sku?': 'string',
        'type?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getApiV1ProductStatusOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
})

export const postApiV1ProductUpdateActionOrderIdHandler = defineHandler({
  param: { '~standard': type({ action: 'string', orderId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'credits?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Specify an amount of credits which should be added to the order'),
    })['~standard'],
  },
})

export const getApiV1ProductOrderIdHandler = defineHandler({
  param: { '~standard': type({ orderId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'childOrders?': 'string[]',
        'data?': 'string',
        mimeType: 'string',
        productOrderId: 'string',
        uri: 'string',
      }),
    ).or(type({ data: type({}), mimeType: 'string', productOrderId: 'string', uri: 'string' }))[
      '~standard'
    ],
  },
})

export const getApiV1SystemCountriesHandler = defineHandler({
  response: {
    '~standard': type(type({ 'country_code?': 'string', 'country_name?': 'string' })).array()[
      '~standard'
    ],
  },
})

export const getApiV1SystemHealthHandler = defineHandler({
  response: {
    '~standard': type(type({ 'name?': 'string', 'status?': 'string' })).array()['~standard'],
  },
})

export const getApiV1SystemPricelistHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'cost_per_unit?': 'string',
        'max?': 'string',
        'metric_id?': 'string',
        'min?': 'string',
        'sku?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getApiV1TinVerificationBasicCheckHandler = defineHandler({
  query: { '~standard': type({ tin: 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      matchStatus: 'string',
      name: 'string',
      possibleMatch: 'string',
      tin: 'string',
      validationStatus: 'string',
    })['~standard'],
  },
})

export const getApiV1TinVerificationComprehensiveCheckHandler = defineHandler({
  query: {
    '~standard': type({
      tin: 'string',
      name: 'string',
      'threshold?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      einResult: 'string',
      matchedCompanies:
        Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
      tinResult: 'string',
    })['~standard'],
  },
})

export const getApiV1TinVerificationNameLookupHandler = defineHandler({
  query: { '~standard': type({ tin: 'string' })['~standard'] },
  response: {
    '~standard': type({ matchStatus: 'string', possibleMatch: 'string', tin: 'string' })[
      '~standard'
    ],
  },
})

export const postApiV1VatVerificationBasicCheckCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'companyAddress?': type('string').describe('company address lines'),
      'companyName?': type('string').describe('Company name'),
      'companyNumber?': type('string').describe('official company number'),
      vatNumber: type('string').describe('VAT number to validate'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'candidate?': type(
        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
      ).array(),
      'company?':
        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
      confidenceScore: 'number',
      validationStatus: 'boolean',
    })['~standard'],
  },
})

export const postApiV1VatVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'companyAddress?': type('string').describe('company address lines'),
      'companyName?': type('string').describe('Company name'),
      'companyNumber?': type('string').describe('official company number'),
      vatNumber: type('string').describe('VAT number to validate'),
    })['~standard'],
  },
})

export const postApiV1VatVerificationLeveltwoCheckCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'confirmation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If a confirmation document should be ordered'),
      vatNumber: type('string').describe('VAT number to validate'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'address?': 'string',
      'confirmation?': 'string',
      level: 'string',
      'name?': 'string',
      validationStatus: 'boolean',
    })['~standard'],
  },
})

export const postApiV1VatVerificationLookupCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'address?': type('string').describe('Company address'),
      name: type('string').describe('Company name'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})
