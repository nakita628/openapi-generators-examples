import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserKeySecurityScheme = { in: 'header', name: 'user_key', type: 'apiKey' }

export const getApiV1CompanyAnnouncementIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(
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
})

export const postApiV1CompanyDeepsearchIsinHandler = defineHandler({
  form: v.partial(
    v.object({
      isin: v.pipe(
        v.string(),
        v.description('A list of ISIN numbers seperated by comma (maximum) is 100'),
      ),
    }),
  ),
  response: v.array(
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
})

export const getApiV1CompanyDeepsearchLeiNumberHandler = defineHandler({
  param: v.object({ number: v.string() }),
  query: v.partial(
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
  response: v.partial(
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
      last_page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
})

export const getApiV1CompanyDeepsearchNameCountryNameHandler = defineHandler({
  param: v.object({ country: v.string(), name: v.string() }),
})

export const getApiV1CompanyDeepsearchNumberCountryNumberHandler = defineHandler({
  param: v.object({ country: v.string(), number: v.string() }),
})

export const getApiV1CompanyMonitoringChangeTypesHandler = defineHandler({
  response: v.array(v.string()),
})

export const getApiV1CompanyMonitoringListHandler = defineHandler({})

export const getApiV1CompanyMonitoringListIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV1CompanyMonitoringRegisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.object({
    callbackUrl: v.pipe(v.string(), v.description('Callback URL')),
    changeType: v.pipe(v.string(), v.description('ChangeType to monitor')),
  }),
})

export const postApiV1CompanyMonitoringUnregisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiV1CompanyNotificationListHandler = defineHandler({})

export const getApiV1CompanyNotificationListIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(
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
})

export const postApiV1CompanyNotificationRegisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.object({ callbackUrl: v.pipe(v.string(), v.description('Callback URL')) }),
  response: v.object({ monitorStatus: v.string(), notificationId: v.string() }),
})

export const postApiV1CompanyNotificationUnregisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiV1CompanySearchNameCountryNameHandler = defineHandler({
  param: v.object({ country: v.string(), name: v.string() }),
  query: v.partial(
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
  response: v.array(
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
})

export const getApiV1CompanySearchNumberCountryNumberHandler = defineHandler({
  param: v.object({ country: v.string(), number: v.string() }),
  query: v.partial(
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
})

export const postApiV1CompanySearchCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('Company address (or address partial)')),
      name: v.pipe(v.string(), v.description('Company name')),
      number: v.pipe(v.string(), v.description('Company registration number')),
      phone: v.pipe(v.string(), v.description('Company contact phone number')),
      url: v.pipe(v.string(), v.description('Company url')),
      vat: v.pipe(v.string(), v.description('Company VAT number')),
    }),
  ),
})

export const getApiV1CompanyIdAnnouncementsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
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
})

export const getApiV1CompanyIdSuperCountryHandler = defineHandler({
  param: v.object({ id: v.string(), country: v.string() }),
  query: v.partial(v.object({ lang: v.picklist(['', 'OG', 'EN']) })),
})

export const getApiV1CompanyIdDatasetHandler = defineHandler({
  param: v.object({
    id: v.string(),
    dataset: v.picklist(['', 'mini', 'master', 'full', 'refresh']),
  }),
  query: v.partial(
    v.object({
      check_stock_listing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      lang: v.picklist(['', 'EN', 'ES', 'FR']),
    }),
  ),
  response: v.lazy(
    () =>
      Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
  ),
})

export const getApiV1EinVerificationBasicCheckHandler = defineHandler({
  query: v.object({ ein: v.string() }),
  response: v.object({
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
})

export const getApiV1EinVerificationComprehensiveCheckHandler = defineHandler({
  query: v.object({ ein: v.string() }),
  response: v.object({
    ein: v.string(),
    matched_ein_companies: v.lazy(
      () =>
        Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
    ),
    timestamp: v.number(),
    validationStatus: v.boolean(),
  }),
})

export const getApiV1EinVerificationLookupHandler = defineHandler({
  query: v.object({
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
  response: v.object({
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
})

export const postApiV1IbanVerificationCheckIbanHandler = defineHandler({
  form: v.object({
    ibanNumber: v.pipe(
      v.string(),
      v.description('IBAN number to validate'),
      v.metadata({ examples: ['AT483200000012345864'] }),
    ),
  }),
  response: v.object({ valid: v.boolean() }),
})

export const postApiV1IbanVerificationComprehensiveCheckIbanHandler = defineHandler({
  form: v.object({
    ibanNumber: v.pipe(
      v.string(),
      v.description('IBAN number to validate'),
      v.metadata({ examples: ['AT483200000012345864'] }),
    ),
  }),
  response: Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema,
})

export const postApiV1NifVerificationBasicCheckCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.object({
    companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
    companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
    nifNumber: v.pipe(v.string(), v.description('NIF number to validate')),
  }),
  response: v.object({
    companyName: v.optional(v.string()),
    confidenceScore: v.number(),
    nifNumber: v.number(),
    validationStatus: v.boolean(),
  }),
})

export const postApiV1NifVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.object({
    companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
    companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
    nifNumber: v.pipe(v.string(), v.description('NIF number to validate')),
  }),
  response: v.object({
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
})

export const getApiV1PepsanctionMonitorListHandler = defineHandler({
  response: v.array(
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
})

export const postApiV1PepsanctionMonitorUnregisterIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiV1PepsanctionMonitorUpdateIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.partial(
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
  response: v.partial(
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
})

export const postApiV1PepsanctionOrderTypeSearchHandler = defineHandler({
  param: v.object({ type: v.picklist(['', 'B', 'P']), search: v.string() }),
  form: v.partial(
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
})

export const getApiV1PepsanctionRetrieveIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    accept: v.optional(v.picklist(['application/json', 'application/pdf']), 'application/json'),
  }),
  response: v.object({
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
})

export const getApiV1ProductAvailabilitySkuSubjectIdHandler = defineHandler({
  param: v.object({ sku: v.string(), subjectId: v.string() }),
  response: v.object({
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
})

export const getApiV1ProductCatalogCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  response: v.object({
    countryCode: v.optional(v.string()),
    description: v.optional(v.string()),
    form: v.optional(v.string()),
    method: v.optional(v.string()),
    name: v.optional(v.string()),
    price: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    sku: v.optional(v.string()),
    url: v.string(),
  }),
})

export const getApiV1ProductNotifierNotifierIdHandler = defineHandler({
  param: v.object({ notifierId: v.string() }),
})

export const postApiV1ProductNotifierOrderIdTypeUriHandler = defineHandler({
  param: v.object({ orderId: v.string(), type: v.string(), uri: v.string() }),
  response: v.object({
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
})

export const postApiV1ProductOrderConciergeHandler = defineHandler({
  form: v.partial(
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
})

export const postApiV1ProductOrderUboHandler = defineHandler({
  form: v.object({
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
      v.description('KYC API Id (32 byte hexid) of the company you want to place the order for'),
      v.metadata({ examples: ['null'] }),
    ),
  }),
})

export const postApiV1ProductOrderSkuOptionSubjectIdHandler = defineHandler({
  param: v.object({ sku: v.string(), option: v.string(), subjectId: v.string() }),
})

export const postApiV1ProductOrderSkuSubjectIdHandler = defineHandler({
  param: v.object({ sku: v.string(), subjectId: v.string() }),
  response: v.object({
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
})

export const getApiV1ProductSearchSubjectIdHandler = defineHandler({
  param: v.object({ subjectId: v.string() }),
  response: v.array(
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
})

export const getApiV1ProductStatusOrderIdHandler = defineHandler({
  param: v.object({ orderId: v.string() }),
})

export const postApiV1ProductUpdateActionOrderIdHandler = defineHandler({
  param: v.object({ action: v.string(), orderId: v.string() }),
  form: v.partial(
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
})

export const getApiV1ProductOrderIdHandler = defineHandler({
  param: v.object({ orderId: v.string() }),
  response: v.union([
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
})

export const getApiV1SystemCountriesHandler = defineHandler({
  response: v.array(v.partial(v.object({ country_code: v.string(), country_name: v.string() }))),
})

export const getApiV1SystemHealthHandler = defineHandler({
  response: v.array(v.partial(v.object({ name: v.string(), status: v.string() }))),
})

export const getApiV1SystemPricelistHandler = defineHandler({
  response: v.array(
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
})

export const getApiV1TinVerificationBasicCheckHandler = defineHandler({
  query: v.object({ tin: v.string(), name: v.string() }),
  response: v.object({
    matchStatus: v.string(),
    name: v.string(),
    possibleMatch: v.string(),
    tin: v.string(),
    validationStatus: v.string(),
  }),
})

export const getApiV1TinVerificationComprehensiveCheckHandler = defineHandler({
  query: v.object({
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
  response: v.object({
    einResult: v.string(),
    matchedCompanies:
      Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
    tinResult: v.string(),
  }),
})

export const getApiV1TinVerificationNameLookupHandler = defineHandler({
  query: v.object({ tin: v.string() }),
  response: v.object({ matchStatus: v.string(), possibleMatch: v.string(), tin: v.string() }),
})

export const postApiV1VatVerificationBasicCheckCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.object({
    companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
    companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
    companyNumber: v.optional(v.pipe(v.string(), v.description('official company number'))),
    vatNumber: v.pipe(v.string(), v.description('VAT number to validate')),
  }),
  response: v.object({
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
})

export const postApiV1VatVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.object({
    companyAddress: v.optional(v.pipe(v.string(), v.description('company address lines'))),
    companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
    companyNumber: v.optional(v.pipe(v.string(), v.description('official company number'))),
    vatNumber: v.pipe(v.string(), v.description('VAT number to validate')),
  }),
})

export const postApiV1VatVerificationLeveltwoCheckCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.object({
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
  response: v.object({
    address: v.optional(v.string()),
    confirmation: v.optional(v.string()),
    level: v.string(),
    name: v.optional(v.string()),
    validationStatus: v.boolean(),
  }),
})

export const postApiV1VatVerificationLookupCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
  form: v.object({
    address: v.optional(
      v.pipe(v.string(), v.description('Company address'), v.metadata({ examples: ['null'] })),
    ),
    name: v.pipe(v.string(), v.description('Company name'), v.metadata({ examples: ['null'] })),
  }),
  response: v.pipe(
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
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
    v.check((input) => ['validationStatus', 'level'].every((key) => key in input)),
  ),
})
