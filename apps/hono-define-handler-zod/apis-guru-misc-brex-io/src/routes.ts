import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserKeySecurityScheme = { in: 'header', name: 'user_key', type: 'apiKey' }

export const getApiV1CompanyAnnouncementIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(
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
})

export const postApiV1CompanyDeepsearchIsinHandler = defineHandler({
  form: z.object({
    isin: z
      .string()
      .meta({ description: 'A list of ISIN numbers seperated by comma (maximum) is 100' })
      .exactOptional(),
  }),
  response: z.array(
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
})

export const getApiV1CompanyDeepsearchLeiNumberHandler = defineHandler({
  param: z.object({ number: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.object({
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
})

export const getApiV1CompanyDeepsearchNameCountryNameHandler = defineHandler({
  param: z.object({ country: z.string(), name: z.string() }),
})

export const getApiV1CompanyDeepsearchNumberCountryNumberHandler = defineHandler({
  param: z.object({ country: z.string(), number: z.string() }),
})

export const getApiV1CompanyMonitoringChangeTypesHandler = defineHandler({
  response: z.array(z.string()),
})

export const getApiV1CompanyMonitoringListHandler = defineHandler({})

export const getApiV1CompanyMonitoringListIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiV1CompanyMonitoringRegisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({
    callbackUrl: z.string().meta({ description: 'Callback URL' }),
    changeType: z.string().meta({ description: 'ChangeType to monitor' }),
  }),
})

export const postApiV1CompanyMonitoringUnregisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiV1CompanyNotificationListHandler = defineHandler({})

export const getApiV1CompanyNotificationListIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(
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
})

export const postApiV1CompanyNotificationRegisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({ callbackUrl: z.string().meta({ description: 'Callback URL' }) }),
  response: z.object({ monitorStatus: z.string(), notificationId: z.string() }),
})

export const postApiV1CompanyNotificationUnregisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiV1CompanySearchNameCountryNameHandler = defineHandler({
  param: z.object({ country: z.string(), name: z.string() }),
  query: z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
  response: z.array(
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
})

export const getApiV1CompanySearchNumberCountryNumberHandler = defineHandler({
  param: z.object({ country: z.string(), number: z.string() }),
  query: z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
})

export const postApiV1CompanySearchCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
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
})

export const getApiV1CompanyIdAnnouncementsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    data: z.stringbool().exactOptional(),
  }),
})

export const getApiV1CompanyIdSuperCountryHandler = defineHandler({
  param: z.object({ id: z.string(), country: z.string() }),
  query: z.object({ lang: z.enum(['', 'OG', 'EN']).exactOptional() }),
})

export const getApiV1CompanyIdDatasetHandler = defineHandler({
  param: z.object({ id: z.string(), dataset: z.enum(['', 'mini', 'master', 'full', 'refresh']) }),
  query: z.object({
    check_stock_listing: z.stringbool().exactOptional(),
    lang: z.enum(['', 'EN', 'ES', 'FR']).exactOptional(),
  }),
  response: z.lazy(
    () =>
      Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
  ),
})

export const getApiV1EinVerificationBasicCheckHandler = defineHandler({
  query: z.object({ ein: z.string() }),
  response: z.object({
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
})

export const getApiV1EinVerificationComprehensiveCheckHandler = defineHandler({
  query: z.object({ ein: z.string() }),
  response: z.object({
    ein: z.string(),
    matched_ein_companies: z.lazy(
      () =>
        Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
    ),
    timestamp: z.number(),
    validationStatus: z.boolean(),
  }),
})

export const getApiV1EinVerificationLookupHandler = defineHandler({
  query: z.object({
    name: z.string(),
    state: z.string().exactOptional(),
    zip: z.string().exactOptional(),
    tight: z.stringbool().exactOptional(),
  }),
  response: z.object({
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
})

export const postApiV1IbanVerificationCheckIbanHandler = defineHandler({
  form: z.object({
    ibanNumber: z
      .string()
      .meta({ description: 'IBAN number to validate', examples: ['AT483200000012345864'] }),
  }),
  response: z.object({ valid: z.boolean() }),
})

export const postApiV1IbanVerificationComprehensiveCheckIbanHandler = defineHandler({
  form: z.object({
    ibanNumber: z
      .string()
      .meta({ description: 'IBAN number to validate', examples: ['AT483200000012345864'] }),
  }),
  response: Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema,
})

export const postApiV1NifVerificationBasicCheckCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
    companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    nifNumber: z.string().meta({ description: 'NIF number to validate' }),
  }),
  response: z.object({
    companyName: z.string().exactOptional(),
    confidenceScore: z.number(),
    nifNumber: z.number(),
    validationStatus: z.boolean(),
  }),
})

export const postApiV1NifVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
    companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    nifNumber: z.string().meta({ description: 'NIF number to validate' }),
  }),
  response: z.object({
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
})

export const getApiV1PepsanctionMonitorListHandler = defineHandler({
  response: z.array(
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
})

export const postApiV1PepsanctionMonitorUnregisterIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiV1PepsanctionMonitorUpdateIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({
    Webhook: z
      .string()
      .meta({
        description:
          'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
        examples: ['null'],
      })
      .exactOptional(),
  }),
  response: z.object({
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
})

export const postApiV1PepsanctionOrderTypeSearchHandler = defineHandler({
  param: z.object({ type: z.enum(['', 'B', 'P']), search: z.string() }),
  form: z.object({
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
})

export const getApiV1PepsanctionRetrieveIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    accept: z
      .enum(['application/json', 'application/pdf'])
      .default('application/json')
      .exactOptional(),
  }),
  response: z.object({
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
})

export const getApiV1ProductAvailabilitySkuSubjectIdHandler = defineHandler({
  param: z.object({ sku: z.string(), subjectId: z.string() }),
  response: z.object({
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
})

export const getApiV1ProductCatalogCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  response: z.object({
    countryCode: z.string().exactOptional(),
    description: z.string().exactOptional(),
    form: z.string().exactOptional(),
    method: z.string().exactOptional(),
    name: z.string().exactOptional(),
    price: z.float32().exactOptional(),
    sku: z.string().exactOptional(),
    url: z.string(),
  }),
})

export const getApiV1ProductNotifierNotifierIdHandler = defineHandler({
  param: z.object({ notifierId: z.string() }),
})

export const postApiV1ProductNotifierOrderIdTypeUriHandler = defineHandler({
  param: z.object({ orderId: z.string(), type: z.string(), uri: z.string() }),
  response: z.object({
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
})

export const postApiV1ProductOrderConciergeHandler = defineHandler({
  form: z.object({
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
      .meta({ description: 'If the companies residency should be investigated', examples: [false] })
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
})

export const postApiV1ProductOrderUboHandler = defineHandler({
  form: z.object({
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
        description: 'Specify a maximum amount of credits which should be used. To disable use -1',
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
        description: 'KYC API Id (32 byte hexid) of the company you want to place the order for',
        examples: ['null'],
      }),
  }),
})

export const postApiV1ProductOrderSkuOptionSubjectIdHandler = defineHandler({
  param: z.object({ sku: z.string(), option: z.string(), subjectId: z.string() }),
})

export const postApiV1ProductOrderSkuSubjectIdHandler = defineHandler({
  param: z.object({ sku: z.string(), subjectId: z.string() }),
  response: z.object({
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
})

export const getApiV1ProductSearchSubjectIdHandler = defineHandler({
  param: z.object({ subjectId: z.string() }),
  response: z.array(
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
})

export const getApiV1ProductStatusOrderIdHandler = defineHandler({
  param: z.object({ orderId: z.string() }),
})

export const postApiV1ProductUpdateActionOrderIdHandler = defineHandler({
  param: z.object({ action: z.string(), orderId: z.string() }),
  form: z.object({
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
})

export const getApiV1ProductOrderIdHandler = defineHandler({
  param: z.object({ orderId: z.string() }),
  response: z.xor([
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
})

export const getApiV1SystemCountriesHandler = defineHandler({
  response: z.array(
    z.object({
      country_code: z.string().exactOptional(),
      country_name: z.string().exactOptional(),
    }),
  ),
})

export const getApiV1SystemHealthHandler = defineHandler({
  response: z.array(
    z.object({ name: z.string().exactOptional(), status: z.string().exactOptional() }),
  ),
})

export const getApiV1SystemPricelistHandler = defineHandler({
  response: z.array(
    z.object({
      cost_per_unit: z.string().exactOptional(),
      max: z.string().exactOptional(),
      metric_id: z.string().exactOptional(),
      min: z.string().exactOptional(),
      sku: z.string().exactOptional(),
    }),
  ),
})

export const getApiV1TinVerificationBasicCheckHandler = defineHandler({
  query: z.object({ tin: z.string(), name: z.string() }),
  response: z.object({
    matchStatus: z.string(),
    name: z.string(),
    possibleMatch: z.string(),
    tin: z.string(),
    validationStatus: z.string(),
  }),
})

export const getApiV1TinVerificationComprehensiveCheckHandler = defineHandler({
  query: z.object({
    tin: z.string(),
    name: z.string(),
    threshold: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.object({
    einResult: z.string(),
    matchedCompanies:
      Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
    tinResult: z.string(),
  }),
})

export const getApiV1TinVerificationNameLookupHandler = defineHandler({
  query: z.object({ tin: z.string() }),
  response: z.object({ matchStatus: z.string(), possibleMatch: z.string(), tin: z.string() }),
})

export const postApiV1VatVerificationBasicCheckCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
    companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    companyNumber: z.string().meta({ description: 'official company number' }).exactOptional(),
    vatNumber: z.string().meta({ description: 'VAT number to validate' }),
  }),
  response: z.object({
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
})

export const postApiV1VatVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
    companyAddress: z.string().meta({ description: 'company address lines' }).exactOptional(),
    companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
    companyNumber: z.string().meta({ description: 'official company number' }).exactOptional(),
    vatNumber: z.string().meta({ description: 'VAT number to validate' }),
  }),
})

export const postApiV1VatVerificationLeveltwoCheckCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
    confirmation: z
      .stringbool()
      .meta({ description: 'If a confirmation document should be ordered' })
      .exactOptional(),
    vatNumber: z.string().meta({ description: 'VAT number to validate' }),
  }),
  response: z.object({
    address: z.string().exactOptional(),
    confirmation: z.string().exactOptional(),
    level: z.string(),
    name: z.string().exactOptional(),
    validationStatus: z.boolean(),
  }),
})

export const postApiV1VatVerificationLookupCountryHandler = defineHandler({
  param: z.object({ country: z.string() }),
  form: z.object({
    address: z
      .string()
      .meta({ description: 'Company address', examples: ['null'] })
      .exactOptional(),
    name: z.string().meta({ description: 'Company name', examples: ['null'] }),
  }),
  response: z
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
})
