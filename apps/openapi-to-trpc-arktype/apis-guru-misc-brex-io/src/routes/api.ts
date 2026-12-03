import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CompanyAnnouncementId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyDeepsearchIsin: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchLeiNumber: t.procedure
    .input(
      type({
        number: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNameCountryName: t.procedure
    .input(type({ country: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNumberCountryNumber: t.procedure
    .input(type({ country: 'string', number: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyMonitoringChangeTypes: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringListId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CompanyMonitoringRegisterId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CompanyMonitoringUnregisterId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyNotificationList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyNotificationListId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(
        type({
          'callbackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'callbackUrl?': 'string',
          'created?':
            Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          'monitorStatus?': 'string',
          'notificationId?': 'string',
          'subjectId?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationRegisterId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ monitorStatus: 'string', notificationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationUnregisterId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNameCountryName: t.procedure
    .input(
      type({
        country: 'string',
        name: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNumberCountryNumber: t.procedure
    .input(
      type({
        country: 'string',
        number: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanySearchCountry: t.procedure.input(type({ country: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyIdAnnouncements: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'data?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdSuperCountry: t.procedure
    .input(type({ id: 'string', country: 'string', 'lang?': "'' | 'OG' | 'EN'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdDataset: t.procedure
    .input(
      type({
        id: 'string',
        'check_stock_listing?': 'boolean',
        dataset: "'' | 'mini' | 'master' | 'full' | 'refresh'",
        'lang?': "'' | 'EN' | 'ES' | 'FR'",
      }),
    )
    .output(
      Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationBasicCheck: t.procedure
    .input(type({ ein: 'string' }))
    .output(
      type({
        confidence_score: 'string',
        confidence_score_explanation: 'string',
        dba_score: 'string',
        dba_score_explanation: 'string',
        ein: 'string',
        irs_score: 'string',
        irs_score_explanation: 'string',
        timestamp: 'number',
        validationStatus: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationComprehensiveCheck: t.procedure
    .input(type({ ein: 'string' }))
    .output(
      type({
        ein: 'string',
        matched_ein_companies:
          Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
        timestamp: 'number',
        validationStatus: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationLookup: t.procedure
    .input(type({ name: 'string', 'state?': 'string', 'zip?': 'string', 'tight?': 'boolean' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationCheckIban: t.procedure
    .output(type({ valid: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationComprehensiveCheckIban: t.procedure
    .output(Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationBasicCheckCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(
      type({
        'companyName?': 'string',
        confidenceScore: 'number',
        nifNumber: 'number',
        validationStatus: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationComprehensiveCheckCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionMonitorList: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUnregisterId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUpdateId: t.procedure
    .input(type({ id: 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionOrderTypeSearch: t.procedure
    .input(type({ type: "'' | 'B' | 'P'", search: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionRetrieveId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductAvailabilitySkuSubjectId: t.procedure
    .input(type({ sku: 'string', subjectId: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductCatalogCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(
      type({
        'countryCode?': 'string',
        'description?': 'string',
        'form?': 'string',
        'method?': 'string',
        'name?': 'string',
        'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'sku?': 'string',
        url: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductNotifierNotifierId: t.procedure.input(type({ notifierId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductNotifierOrderIdTypeUri: t.procedure
    .input(type({ orderId: 'string', type: 'string', uri: 'string' }))
    .output(
      type({
        callback: 'string',
        'identity?': 'string',
        lastCallTime:
          Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
        lastResponseCode: 'number.integer',
        notifierType: 'string',
        productOrderIdentity: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductOrderConcierge: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductOrderUbo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductOrderSkuOptionSubjectId: t.procedure
    .input(type({ sku: 'string', option: 'string', subjectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductOrderSkuSubjectId: t.procedure
    .input(type({ sku: 'string', subjectId: 'string' }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductSearchSubjectId: t.procedure
    .input(type({ subjectId: 'string' }))
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductStatusOrderId: t.procedure.input(type({ orderId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ProductUpdateActionOrderId: t.procedure
    .input(type({ action: 'string', orderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductOrderId: t.procedure
    .input(type({ orderId: 'string' }))
    .output(
      type(
        type({
          'childOrders?': 'string[]',
          'data?': 'string',
          mimeType: 'string',
          productOrderId: 'string',
          uri: 'string',
        }),
      ).or(type({ data: type({}), mimeType: 'string', productOrderId: 'string', uri: 'string' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemCountries: t.procedure
    .output(type(type({ 'country_code?': 'string', 'country_name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemHealth: t.procedure
    .output(type(type({ 'name?': 'string', 'status?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemPricelist: t.procedure
    .output(
      type(
        type({
          'cost_per_unit?': 'string',
          'max?': 'string',
          'metric_id?': 'string',
          'min?': 'string',
          'sku?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationBasicCheck: t.procedure
    .input(type({ tin: 'string', name: 'string' }))
    .output(
      type({
        matchStatus: 'string',
        name: 'string',
        possibleMatch: 'string',
        tin: 'string',
        validationStatus: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationComprehensiveCheck: t.procedure
    .input(
      type({
        tin: 'string',
        name: 'string',
        'threshold?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        einResult: 'string',
        matchedCompanies:
          Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
        tinResult: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationNameLookup: t.procedure
    .input(type({ tin: 'string' }))
    .output(type({ matchStatus: 'string', possibleMatch: 'string', tin: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationBasicCheckCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(
      type({
        'candidate?': type(
          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
        ).array(),
        'company?':
          Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
        confidenceScore: 'number',
        validationStatus: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationComprehensiveCheckCountry: t.procedure
    .input(type({ country: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLeveltwoCheckCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(
      type({
        'address?': 'string',
        'confirmation?': 'string',
        level: 'string',
        'name?': 'string',
        validationStatus: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLookupCountry: t.procedure
    .input(type({ country: 'string' }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
