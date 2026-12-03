import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  CompanyAnnouncementParams: t.Object({ id: t.String() }),
  CompanyAnnouncementResponse200: t.Array(
    t.Object({
      countryCode: t.Optional(t.String()),
      id: t.Optional(t.String()),
      registrationNumber: t.Optional(t.String()),
      structured: t.Optional(t.String()),
      text: t.Optional(t.String()),
      time: t.Optional(t.Date()),
      type: t.Optional(t.String()),
    }),
  ),
  CompanyDeepsearchISINBody: t.Object({
    isin: t.Optional(
      t.String({ description: 'A list of ISIN numbers seperated by comma (maximum) is 100' }),
    ),
  }),
  CompanyDeepsearchISINResponse200: t.Array(
    t.Object({
      isin: t.Optional(t.String()),
      listings: t.Optional(
        t.Array(
          t.Object({
            additionalSecurityType: t.Optional(t.String()),
            exchCode: t.Optional(t.String()),
            identifier: t.Optional(t.String()),
            marketSector: t.Optional(t.String()),
            name: t.Optional(t.String()),
            securityDescription: t.Optional(t.String()),
            securityType: t.Optional(t.String()),
            shareClassId: t.Optional(t.String()),
            stockId: t.Optional(t.String()),
            symbol: t.Optional(t.String()),
          }),
        ),
      ),
      validIsin: t.Optional(t.Boolean()),
    }),
  ),
  CompanyDeepsearchLEIParams: t.Object({ number: t.String() }),
  CompanyDeepsearchLEIQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  CompanyDeepsearchLEIResponse200: t.Object({
    company: t.Optional(
      t.Object({
        address: t.Optional(t.Array(t.String())),
        country: t.String(),
        dateOfIncorporation: t.Optional(t.String()),
        extraData: t.Optional(t.Object({})),
        formattedAddress: t.Optional(t.Array(t.String())),
        id: t.String(),
        legalForm: t.Optional(t.String()),
        managingDirectors: t.Optional(t.Array(t.String())),
        name: t.String(),
        registrationNumber: t.String(),
        requestTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        secretaries: t.Optional(t.Array(t.String())),
        sicNaceCodes: t.Optional(t.Array(t.String())),
        status: t.Optional(t.String()),
      }),
    ),
    current_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isins: t.Optional(t.Array(t.String())),
    last_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lei: t.Optional(t.String()),
    next_page: t.Optional(t.String()),
    total_num_isins: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    validLei: t.Optional(t.Boolean()),
  }),
  CompanyDeepsearchNameParams: t.Object({ country: t.String(), name: t.String() }),
  CompanyDeepsearchNumberParams: t.Object({ country: t.String(), number: t.String() }),
  CompanyMonitorChangeTypesListResponse200: t.Array(t.String()),
  CompanyMonitorIdParams: t.Object({ id: t.String() }),
  CompanyMonitorRegisterParams: t.Object({ id: t.String() }),
  CompanyMonitorRegisterBody: t.Object({
    callbackUrl: t.String({ description: 'Callback URL' }),
    changeType: t.String({ description: 'ChangeType to monitor' }),
  }),
  CompanyMonitorUnregisterParams: t.Object({ id: t.String() }),
  CompanyNotificationIdParams: t.Object({ id: t.String() }),
  CompanyNotificationIdResponse200: t.Array(
    t.Object({
      callbackCount: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      callbackUrl: t.Optional(t.String()),
      created: t.Optional(t.Unknown()),
      monitorStatus: t.Optional(t.String()),
      notificationId: t.Optional(t.String()),
      subjectId: t.Optional(t.String()),
    }),
  ),
  CompanyNotificationRegisterParams: t.Object({ id: t.String() }),
  CompanyNotificationRegisterBody: t.Object({
    callbackUrl: t.String({ description: 'Callback URL' }),
  }),
  CompanyNotificationRegisterResponse200: t.Object({
    monitorStatus: t.String(),
    notificationId: t.String(),
  }),
  CompanyNotificationUnregisterParams: t.Object({ id: t.String() }),
  CompanySearchNameParams: t.Object({ country: t.String(), name: t.String() }),
  CompanySearchNameQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  CompanySearchNameResponse200: t.Array(
    t.Object({
      address: t.Optional(t.Array(t.String())),
      country: t.Optional(t.String()),
      dateOfIncorporation: t.Optional(t.String()),
      extraData: t.Optional(t.Object({})),
      formattedAddress: t.Optional(t.Array(t.String())),
      id: t.Optional(t.String()),
      legalForm: t.Optional(t.String()),
      managingDirectors: t.Optional(t.Array(t.String())),
      name: t.Optional(t.String()),
      registrationNumber: t.Optional(t.String()),
      requestTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      secretaries: t.Optional(t.Array(t.String())),
      sicNaceCodes: t.Optional(t.Array(t.String())),
      status: t.Optional(t.String()),
    }),
  ),
  CompanySearchNumberParams: t.Object({ country: t.String(), number: t.String() }),
  CompanySearchNumberQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  CompanyAlternativeSearchParams: t.Object({ country: t.String() }),
  CompanyAlternativeSearchBody: t.Object({
    address: t.Optional(t.String({ description: 'Company address (or address partial)' })),
    name: t.Optional(t.String({ description: 'Company name' })),
    number: t.Optional(t.String({ description: 'Company registration number' })),
    phone: t.Optional(t.String({ description: 'Company contact phone number' })),
    url: t.Optional(t.String({ description: 'Company url' })),
    vat: t.Optional(t.String({ description: 'Company VAT number' })),
  }),
  CompanyIdAnnouncementsParams: t.Object({ id: t.String() }),
  CompanyIdAnnouncementsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    data: t.Optional(t.Boolean({ format: '' })),
  }),
  CompanyIdSuperParams: t.Object({ id: t.String(), country: t.String() }),
  CompanyIdSuperQuery: t.Object({
    lang: t.Optional(t.UnionEnum(['', 'OG', 'EN'], { default: undefined })),
  }),
  CompanyIdDatasetParams: t.Object({
    id: t.String(),
    dataset: t.UnionEnum(['', 'mini', 'master', 'full', 'refresh'], { default: undefined }),
  }),
  CompanyIdDatasetQuery: t.Object({
    check_stock_listing: t.Optional(t.Boolean()),
    lang: t.Optional(t.UnionEnum(['', 'EN', 'ES', 'FR'], { default: undefined })),
  }),
  CompanyIdDatasetResponse200: t.Unknown(),
  EinVerificationBasicQuery: t.Object({ ein: t.String() }),
  EinVerificationBasicResponse200: t.Object({
    confidence_score: t.String(),
    confidence_score_explanation: t.String(),
    dba_score: t.String(),
    dba_score_explanation: t.String(),
    ein: t.String(),
    irs_score: t.String(),
    irs_score_explanation: t.String(),
    timestamp: t.Number(),
    validationStatus: t.Boolean(),
  }),
  EinVerificationComprehensiveQuery: t.Object({ ein: t.String() }),
  EinVerificationComprehensiveResponse200: t.Object({
    ein: t.String(),
    matched_ein_companies: t.Unknown(),
    timestamp: t.Number(),
    validationStatus: t.Boolean(),
  }),
  EinVerificationLookupQuery: t.Object({
    name: t.String(),
    state: t.Optional(t.String()),
    zip: t.Optional(t.String()),
    tight: t.Optional(t.Boolean()),
  }),
  EinVerificationLookupResponse200: t.Object({
    matched_ein_companies: t.Optional(
      t.Array(
        t.Object({
          address: t.Optional(t.Array(t.String())),
          company_score: t.Optional(t.Number()),
          company_score_explanation: t.Optional(t.String()),
          confidence_score: t.Optional(t.Number()),
          confidence_score_explanation: t.Optional(t.String()),
          dba_score: t.Optional(t.String()),
          dba_score_explanation: t.Optional(t.String()),
          ein: t.Optional(t.String()),
          formattedAddress: t.Optional(t.Array(t.String())),
          irs_score: t.Optional(t.String()),
          irs_score_explanation: t.Optional(t.String()),
          name: t.Optional(t.String()),
          provided_status: t.Optional(t.String()),
          provided_status_explanation: t.Optional(t.String()),
        }),
      ),
    ),
    searchterm_name: t.String(),
    searchterm_state: t.String(),
    searchterm_zip: t.String(),
    tight_search: t.Boolean(),
    timestamp: t.Number(),
  }),
  IbanBasicBody: t.Object({
    ibanNumber: t.String({
      example: 'AT483200000012345864',
      description: 'IBAN number to validate',
    }),
  }),
  IbanBasicResponse200: t.Object({ valid: t.Boolean() }),
  IbanComprehensiveBody: t.Object({
    ibanNumber: t.String({
      example: 'AT483200000012345864',
      description: 'IBAN number to validate',
    }),
  }),
  IbanComprehensiveResponse200: t.Unknown(),
  NifBasicParams: t.Object({ country: t.String() }),
  NifBasicBody: t.Object({
    companyAddress: t.Optional(t.String({ description: 'company address lines' })),
    companyName: t.Optional(t.String({ description: 'Company name' })),
    nifNumber: t.String({ description: 'NIF number to validate' }),
  }),
  NifBasicResponse200: t.Object({
    companyName: t.Optional(t.String()),
    confidenceScore: t.Number(),
    nifNumber: t.Number(),
    validationStatus: t.Boolean(),
  }),
  NifComprehensiveParams: t.Object({ country: t.String() }),
  NifComprehensiveBody: t.Object({
    companyAddress: t.Optional(t.String({ description: 'company address lines' })),
    companyName: t.Optional(t.String({ description: 'Company name' })),
    nifNumber: t.String({ description: 'NIF number to validate' }),
  }),
  NifComprehensiveResponse200: t.Object({
    activity: t.Optional(t.Object({})),
    address: t.Optional(t.String()),
    capital: t.Optional(t.Number()),
    companyName: t.Optional(t.String()),
    confidenceScore: t.Number(),
    currency: t.Optional(t.String()),
    email: t.Optional(t.String()),
    fax: t.Optional(t.String()),
    geo: t.Optional(t.String()),
    legalType: t.Optional(t.String()),
    nifNumber: t.Number(),
    phone: t.Optional(t.String()),
    status: t.Optional(t.Object({})),
    validationStatus: t.Boolean(),
    website: t.Optional(t.String()),
  }),
  PepMonitorListResponse200: t.Array(
    t.Object({
      active: t.Optional(t.Boolean()),
      caseId: t.Optional(t.String()),
      created: t.Optional(t.Unknown()),
      identifier: t.Optional(t.String()),
      structured: t.Optional(t.String()),
      updated: t.Optional(t.String()),
      webhook: t.Optional(t.String()),
    }),
  ),
  PepMonitorUnregisterParams: t.Object({ id: t.String() }),
  PepMonitorUpdateParams: t.Object({ id: t.String() }),
  PepMonitorUpdateBody: t.Object({
    Webhook: t.Optional(
      t.String({
        example: 'null',
        description:
          'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
      }),
    ),
  }),
  PepMonitorUpdateResponse200: t.Object({
    active: t.Optional(t.Boolean()),
    caseId: t.Optional(t.String()),
    created: t.Optional(t.Unknown()),
    identifier: t.Optional(t.String()),
    structured: t.Optional(t.String()),
    updated: t.Optional(t.String()),
    webhook: t.Optional(t.String()),
  }),
  PepOrderParams: t.Object({
    type: t.UnionEnum(['', 'B', 'P'], { default: undefined }),
    search: t.String(),
  }),
  PepOrderBody: t.Object({
    Aliases: t.Optional(
      t.String({
        example: 'null',
        description:
          'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
      }),
    ),
    Country: t.Optional(
      t.String({
        example: 'null',
        description:
          'Optional name of Country to assist in identifying matches based upon location/geography.',
      }),
    ),
    DOB: t.Optional(
      t.String({
        example: 'null',
        description: 'Optional parameter for date of birth name when doing a person search',
      }),
    ),
    FamilyName: t.Optional(
      t.String({
        example: 'null',
        description: 'Optional parameter for last name when doing a person search',
      }),
    ),
    Filters: t.Optional(
      t.String({
        example: 'null',
        description:
          'Optional parameter for restricting search when doing a person search (seperated by commas)',
      }),
    ),
    GivenName: t.Optional(
      t.String({
        example: 'null',
        description: 'Optional parameter for first name when doing a person search',
      }),
    ),
    LEI: t.Optional(
      t.String({
        example: 'null',
        description:
          'Optional Legal Entity Identifier for additional business identifier verification.',
      }),
    ),
    Locale: t.Optional(
      t.String({
        example: 'null',
        description:
          'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
      }),
    ),
    Medialists: t.Optional(
      t.String({
        example: 'NMEDIA',
        description:
          'Optional parameter for selecting only specific media lists. By default all lists are queried',
      }),
    ),
    MiddleName: t.Optional(
      t.String({
        example: 'null',
        description: 'Optional parameter for middle name when doing a person search',
      }),
    ),
    Monitoring: t.Optional(
      t.BooleanString({
        example: false,
        description: 'If this Pep Sanction Check should be continuesly monitored.',
      }),
    ),
    Peplists: t.Optional(
      t.String({
        example: 'GOV,PEPD,SOE',
        description:
          'Optional parameter for selecting only specific pep lists. By default all lists are queried',
      }),
    ),
    Region: t.Optional(
      t.String({
        example: 'null',
        description:
          'Optional name of Region or State to assist in identifying matches based upon location/geography.',
      }),
    ),
    SmartMatch: t.Optional(
      t.BooleanString({
        example: false,
        description: 'Optional parameter for enabling SmartMatch to retrieve more results',
      }),
    ),
    Watchlists: t.Optional(
      t.String({
        example: 'SANCTIONS,FINANCE,TERRORISM,CRIME,SMAGOV,OFAC,MEDICAL',
        description:
          'Optional parameter for selecting only specific watch lists. By default all lists are queried',
      }),
    ),
    Webhook: t.Optional(
      t.String({
        example: 'null',
        description:
          'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
      }),
    ),
  }),
  PepRetrieveParams: t.Object({ id: t.String() }),
  PepRetrieveHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'application/pdf'], { default: 'application/json' }),
    ),
  }),
  PepRetrieveResponse200: t.Object({
    listsChecked: t.String(),
    results: t.Optional(
      t.Object({
        Excerpts: t.Optional(t.String()),
        ResultsURL: t.Optional(t.String()),
        SearchType: t.Optional(t.String()),
        SourceAgency: t.Optional(t.String()),
        SourceEntity: t.Optional(t.String()),
        SourceID: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        SourceName: t.Optional(t.String()),
        SourceType: t.Optional(t.String()),
      }),
    ),
    search: t.String(),
    status: t.String(),
    timestamp: t.Unknown(),
    type: t.String(),
  }),
  ProductAvailabilityParams: t.Object({ sku: t.String(), subjectId: t.String() }),
  ProductAvailabilityResponse200: t.Object({
    availability: t.String(),
    category: t.String(),
    countryCode: t.String(),
    description: t.String(),
    hasOptions: t.Boolean(),
    options: t.Array(t.String()),
    price: t.Number({ format: 'float' }),
    provider: t.String(),
    sku: t.String(),
    type: t.String(),
  }),
  ProductCatalogParams: t.Object({ country: t.String() }),
  ProductCatalogResponse200: t.Object({
    countryCode: t.Optional(t.String()),
    description: t.Optional(t.String()),
    form: t.Optional(t.String()),
    method: t.Optional(t.String()),
    name: t.Optional(t.String()),
    price: t.Optional(t.Number({ format: 'float' })),
    sku: t.Optional(t.String()),
    url: t.String(),
  }),
  ProductNotifierParams: t.Object({ notifierId: t.String() }),
  ProductNotifierCreateParams: t.Object({
    notifierId: t.String(),
    type: t.String(),
    uri: t.String(),
  }),
  ProductNotifierCreateResponse200: t.Object({
    callback: t.String(),
    identity: t.Optional(t.String()),
    lastCallTime: t.Unknown(),
    lastResponseCode: t.Integer({ maximum: 9007199254740991 }),
    notifierType: t.String(),
    productOrderIdentity: t.String(),
  }),
  ProductOrderConciergeBody: t.Object({
    companyName: t.Optional(
      t.String({
        example: 'null',
        description:
          'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
      }),
    ),
    contactEmail: t.Optional(
      t.String({
        example: 'null',
        description:
          'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
      }),
    ),
    contactPhone: t.Optional(
      t.String({
        example: 'null',
        description:
          'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
      }),
    ),
    costConfirmation: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'If the concierge cost should require additional confirmation if a threshold is reached (configured on your plan)',
      }),
    ),
    country: t.Optional(
      t.String({
        example: 'null',
        description: 'Two letter ISO code of the country of the company',
      }),
    ),
    financialData: t.Optional(
      t.BooleanString({
        example: false,
        description: 'If you want financial data of the company to be retrieved',
      }),
    ),
    historicInformation: t.Optional(
      t.BooleanString({
        example: false,
        description: 'If you want historical data of the company to be retrieved',
      }),
    ),
    informationRequirements: t.Optional(
      t.String({
        example: 'null',
        description:
          'Requirements on what document or information should be provided. Please be very precise',
      }),
    ),
    locationInvestigation: t.Optional(
      t.BooleanString({
        example: false,
        description: 'If the companies residency should be investigated',
      }),
    ),
    priority: t.Optional(
      t.String({
        example: 'standard',
        description: 'Priority of order: standard/express are allowed',
      }),
    ),
    registerData: t.Optional(
      t.BooleanString({
        example: false,
        description: 'If you want register data of the company to be retrieved',
      }),
    ),
    registerNumber: t.Optional(
      t.String({
        example: 'null',
        description:
          'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
      }),
    ),
    subjectId: t.Optional(
      t.String({
        example: 'null',
        description: 'Kompanyid of the company you want to place the order for',
      }),
    ),
  }),
  ProductOrderUboBody: t.Object({
    callbackUrl: t.Optional(
      t.String({
        example: 'null',
        description:
          'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
      }),
    ),
    credits: t.Optional(
      t.Numeric({
        example: -1,
        description: 'Specify a maximum amount of credits which should be used. To disable use -1',
      }),
    ),
    includeDocs: t.Optional(
      t.BooleanString({
        example: false,
        description: 'Include purchase of register document to ubo report',
      }),
    ),
    levels: t.Optional(
      t.String({
        example: '25,50',
        description: 'Define a threshold for different levels of crawling',
      }),
    ),
    strategy: t.Optional(
      t.String({
        example: 'FULL',
        description: 'Choose a matching strategy. Available options (FULL,LEVELS)',
      }),
    ),
    subjectId: t.String({
      example: 'null',
      description: 'KYC API Id (32 byte hexid) of the company you want to place the order for',
    }),
  }),
  ProductOrderWithOptionParams: t.Object({ sku: t.String(), subjectId: t.String() }),
  ProductOrderParams: t.Object({ sku: t.String(), subjectId: t.String() }),
  ProductOrderResponse200: t.Object({
    identity: t.String(),
    option: t.String(),
    ordered: t.Unknown(),
    owner: t.String(),
    price: t.Number({ format: 'float' }),
    sku: t.String(),
    status: t.String(),
    subjectId: t.String(),
    subjectValue: t.String(),
  }),
  ProductSearchParams: t.Object({ subjectId: t.String() }),
  ProductSearchResponse200: t.Array(
    t.Object({
      availability: t.Optional(t.String()),
      category: t.Optional(t.String()),
      countryCode: t.Optional(t.String()),
      description: t.Optional(t.String()),
      hasOptions: t.Optional(t.Boolean()),
      options: t.Optional(t.Array(t.String())),
      price: t.Optional(t.Number({ format: 'float' })),
      provider: t.Optional(t.String()),
      sku: t.Optional(t.String()),
      type: t.Optional(t.String()),
    }),
  ),
  ProductStatusParams: t.Object({ orderId: t.String() }),
  ProductUpdateActionParams: t.Object({ action: t.String(), orderId: t.String() }),
  ProductUpdateActionBody: t.Object({
    credits: t.Optional(
      t.Numeric({
        example: 100,
        description: 'Specify an amount of credits which should be added to the order',
      }),
    ),
  }),
  ProductRetrieveParams: t.Object({ orderId: t.String() }),
  ProductRetrieveResponse200: t.Union([
    t.Object({
      childOrders: t.Optional(t.Array(t.String())),
      data: t.Optional(t.String()),
      mimeType: t.String(),
      productOrderId: t.String(),
      uri: t.String(),
    }),
    t.Object({
      data: t.Object({}),
      mimeType: t.String(),
      productOrderId: t.String(),
      uri: t.String(),
    }),
  ]),
  SystemCountriesResponse200: t.Array(
    t.Object({ country_code: t.Optional(t.String()), country_name: t.Optional(t.String()) }),
  ),
  SystemCountriesResponsedefault: t.Object({
    code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    fault: t.Optional(t.String()),
    message: t.String(),
    tag: t.String(),
  }),
  HealthCheckResponse200: t.Array(
    t.Object({ name: t.Optional(t.String()), status: t.Optional(t.String()) }),
  ),
  SystemPricelistResponse200: t.Array(
    t.Object({
      cost_per_unit: t.Optional(t.String()),
      max: t.Optional(t.String()),
      metric_id: t.Optional(t.String()),
      min: t.Optional(t.String()),
      sku: t.Optional(t.String()),
    }),
  ),
  TinVerificationBasicCheckQuery: t.Object({ tin: t.String(), name: t.String() }),
  TinVerificationBasicCheckResponse200: t.Object({
    matchStatus: t.String(),
    name: t.String(),
    possibleMatch: t.String(),
    tin: t.String(),
    validationStatus: t.String(),
  }),
  TinVerificationComprehensiveCheckQuery: t.Object({
    tin: t.String(),
    name: t.String(),
    threshold: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  TinVerificationComprehensiveCheckResponse200: t.Object({
    einResult: t.String(),
    matchedCompanies: t.Unknown(),
    tinResult: t.String(),
  }),
  TinVerificationNameLookupQuery: t.Object({ tin: t.String() }),
  TinVerificationNameLookupResponse200: t.Object({
    matchStatus: t.String(),
    possibleMatch: t.String(),
    tin: t.String(),
  }),
  VatBasicParams: t.Object({ country: t.String() }),
  VatBasicBody: t.Object({
    companyAddress: t.Optional(t.String({ description: 'company address lines' })),
    companyName: t.Optional(t.String({ description: 'Company name' })),
    companyNumber: t.Optional(t.String({ description: 'official company number' })),
    vatNumber: t.String({ description: 'VAT number to validate' }),
  }),
  VatBasicResponse200: t.Object({
    candidate: t.Optional(t.Array(t.Unknown())),
    company: t.Optional(t.Unknown()),
    confidenceScore: t.Number(),
    validationStatus: t.Boolean(),
  }),
  VatComprehensiveParams: t.Object({ country: t.String() }),
  VatComprehensiveBody: t.Object({
    companyAddress: t.Optional(t.String({ description: 'company address lines' })),
    companyName: t.Optional(t.String({ description: 'Company name' })),
    companyNumber: t.Optional(t.String({ description: 'official company number' })),
    vatNumber: t.String({ description: 'VAT number to validate' }),
  }),
  VatLevelTwoParams: t.Object({ country: t.String() }),
  VatLevelTwoBody: t.Object({
    confirmation: t.Optional(
      t.BooleanString({ description: 'If a confirmation document should be ordered' }),
    ),
    vatNumber: t.String({ description: 'VAT number to validate' }),
  }),
  VatLevelTwoResponse200: t.Object({
    address: t.Optional(t.String()),
    confirmation: t.Optional(t.String()),
    level: t.String(),
    name: t.Optional(t.String()),
    validationStatus: t.Boolean(),
  }),
  VatLookupParams: t.Object({ country: t.String() }),
  VatLookupBody: t.Object({
    address: t.Optional(t.String({ example: 'null', description: 'Company address' })),
    name: t.String({ example: 'null', description: 'Company name' }),
  }),
  VatLookupResponse200: t.Object({
    matches: t.Optional(
      t.Array(t.Object({ company: t.Optional(t.Unknown()), vat: t.Optional(t.String()) })),
    ),
    searchterm_address: t.Optional(t.String()),
    searchterm_country: t.Optional(t.String()),
    searchterm_name: t.Optional(t.String()),
    timestamp: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
