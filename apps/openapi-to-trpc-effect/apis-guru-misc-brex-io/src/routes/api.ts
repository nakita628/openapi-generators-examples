import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CompanyAnnouncementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            countryCode: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            registrationNumber: Schema.optionalKey(Schema.String),
            structured: Schema.optionalKey(Schema.String),
            text: Schema.optionalKey(Schema.String),
            time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyDeepsearchIsin: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            isin: Schema.optionalKey(Schema.String),
            listings: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  additionalSecurityType: Schema.optionalKey(Schema.String),
                  exchCode: Schema.optionalKey(Schema.String),
                  identifier: Schema.optionalKey(Schema.String),
                  marketSector: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                  securityDescription: Schema.optionalKey(Schema.String),
                  securityType: Schema.optionalKey(Schema.String),
                  shareClassId: Schema.optionalKey(Schema.String),
                  stockId: Schema.optionalKey(Schema.String),
                  symbol: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            validIsin: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchLeiNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(Schema.Array(Schema.String)),
              country: Schema.String,
              dateOfIncorporation: Schema.optionalKey(Schema.String),
              extraData: Schema.optionalKey(Schema.Struct({})),
              formattedAddress: Schema.optionalKey(Schema.Array(Schema.String)),
              id: Schema.String,
              legalForm: Schema.optionalKey(Schema.String),
              managingDirectors: Schema.optionalKey(Schema.Array(Schema.String)),
              name: Schema.String,
              registrationNumber: Schema.String,
              requestTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              secretaries: Schema.optionalKey(Schema.Array(Schema.String)),
              sicNaceCodes: Schema.optionalKey(Schema.Array(Schema.String)),
              status: Schema.optionalKey(Schema.String),
            }),
          ),
          current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          isins: Schema.optionalKey(Schema.Array(Schema.String)),
          last_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lei: Schema.optionalKey(Schema.String),
          next_page: Schema.optionalKey(Schema.String),
          total_num_isins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          validLei: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNameCountryName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyDeepsearchNumberCountryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, number: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyMonitoringChangeTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyMonitoringList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyMonitoringListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyMonitoringRegisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyMonitoringUnregisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyNotificationList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyNotificationListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            callbackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            callbackUrl: Schema.optionalKey(Schema.String),
            created: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
              ),
            ),
            monitorStatus: Schema.optionalKey(Schema.String),
            notificationId: Schema.optionalKey(Schema.String),
            subjectId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationRegisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ monitorStatus: Schema.String, notificationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyNotificationUnregisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNameCountryName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          name: Schema.String,
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            address: Schema.optionalKey(Schema.Array(Schema.String)),
            country: Schema.optionalKey(Schema.String),
            dateOfIncorporation: Schema.optionalKey(Schema.String),
            extraData: Schema.optionalKey(Schema.Struct({})),
            formattedAddress: Schema.optionalKey(Schema.Array(Schema.String)),
            id: Schema.optionalKey(Schema.String),
            legalForm: Schema.optionalKey(Schema.String),
            managingDirectors: Schema.optionalKey(Schema.Array(Schema.String)),
            name: Schema.optionalKey(Schema.String),
            registrationNumber: Schema.optionalKey(Schema.String),
            requestTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secretaries: Schema.optionalKey(Schema.Array(Schema.String)),
            sicNaceCodes: Schema.optionalKey(Schema.Array(Schema.String)),
            status: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchNumberCountryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          number: Schema.String,
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanySearchCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          data: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdSuperCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          country: Schema.String,
          lang: Schema.optionalKey(Schema.Literals(['', 'OG', 'EN'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyIdDataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          check_stock_listing: Schema.optionalKey(Schema.Boolean),
          dataset: Schema.Literals(['', 'mini', 'master', 'full', 'refresh']),
          lang: Schema.optionalKey(Schema.Literals(['', 'EN', 'ES', 'FR'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.suspend(
          () =>
            Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationBasicCheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidence_score: Schema.String,
          confidence_score_explanation: Schema.String,
          dba_score: Schema.String,
          dba_score_explanation: Schema.String,
          ein: Schema.String,
          irs_score: Schema.String,
          irs_score_explanation: Schema.String,
          timestamp: Schema.Number,
          validationStatus: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationComprehensiveCheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ein: Schema.String,
          matched_ein_companies: Schema.suspend(
            () =>
              Paths1api1v11einVerification1lookupGetResponses200ContentApplication1jsonSchemaPropertiesMatchedEinCompanies,
          ),
          timestamp: Schema.Number,
          validationStatus: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EinVerificationLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          state: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          tight: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          matched_ein_companies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.Array(Schema.String)),
                company_score: Schema.optionalKey(Schema.Number),
                company_score_explanation: Schema.optionalKey(Schema.String),
                confidence_score: Schema.optionalKey(Schema.Number),
                confidence_score_explanation: Schema.optionalKey(Schema.String),
                dba_score: Schema.optionalKey(Schema.String),
                dba_score_explanation: Schema.optionalKey(Schema.String),
                ein: Schema.optionalKey(Schema.String),
                formattedAddress: Schema.optionalKey(Schema.Array(Schema.String)),
                irs_score: Schema.optionalKey(Schema.String),
                irs_score_explanation: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                provided_status: Schema.optionalKey(Schema.String),
                provided_status_explanation: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          searchterm_name: Schema.String,
          searchterm_state: Schema.String,
          searchterm_zip: Schema.String,
          tight_search: Schema.Boolean,
          timestamp: Schema.Number,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationCheckIban: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ valid: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IbanVerificationComprehensiveCheckIban: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationBasicCheckCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyName: Schema.optionalKey(Schema.String),
          confidenceScore: Schema.Number,
          nifNumber: Schema.Number,
          validationStatus: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NifVerificationComprehensiveCheckCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity: Schema.optionalKey(Schema.Struct({})),
          address: Schema.optionalKey(Schema.String),
          capital: Schema.optionalKey(Schema.Number),
          companyName: Schema.optionalKey(Schema.String),
          confidenceScore: Schema.Number,
          currency: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          fax: Schema.optionalKey(Schema.String),
          geo: Schema.optionalKey(Schema.String),
          legalType: Schema.optionalKey(Schema.String),
          nifNumber: Schema.Number,
          phone: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Struct({})),
          validationStatus: Schema.Boolean,
          website: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionMonitorList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            active: Schema.optionalKey(Schema.Boolean),
            caseId: Schema.optionalKey(Schema.String),
            created: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
              ),
            ),
            identifier: Schema.optionalKey(Schema.String),
            structured: Schema.optionalKey(Schema.String),
            updated: Schema.optionalKey(Schema.String),
            webhook: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUnregisterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionMonitorUpdateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          caseId: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
            ),
          ),
          identifier: Schema.optionalKey(Schema.String),
          structured: Schema.optionalKey(Schema.String),
          updated: Schema.optionalKey(Schema.String),
          webhook: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PepsanctionOrderTypeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['', 'B', 'P']), search: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PepsanctionRetrieveId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listsChecked: Schema.String,
          results: Schema.optionalKey(
            Schema.Struct({
              Excerpts: Schema.optionalKey(Schema.String),
              ResultsURL: Schema.optionalKey(Schema.String),
              SearchType: Schema.optionalKey(Schema.String),
              SourceAgency: Schema.optionalKey(Schema.String),
              SourceEntity: Schema.optionalKey(Schema.String),
              SourceID: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
              SourceName: Schema.optionalKey(Schema.String),
              SourceType: Schema.optionalKey(Schema.String),
            }),
          ),
          search: Schema.String,
          status: Schema.String,
          timestamp: Schema.suspend(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          ),
          type: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductAvailabilitySkuSubjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          availability: Schema.String,
          category: Schema.String,
          countryCode: Schema.String,
          description: Schema.String,
          hasOptions: Schema.Boolean,
          options: Schema.Array(Schema.String),
          price: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          provider: Schema.String,
          sku: Schema.String,
          type: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductCatalogCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          form: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          price: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          sku: Schema.optionalKey(Schema.String),
          url: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductNotifierNotifierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ notifierId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductNotifierOrderIdTypeUri: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String, type: Schema.String, uri: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.String,
          identity: Schema.optionalKey(Schema.String),
          lastCallTime: Schema.suspend(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          ),
          lastResponseCode: Schema.Number.check(Schema.isInt()),
          notifierType: Schema.String,
          productOrderIdentity: Schema.String,
        }),
      ),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, option: Schema.String, subjectId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductOrderSkuSubjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identity: Schema.String,
          option: Schema.String,
          ordered: Schema.suspend(
            () =>
              Paths1api1v11company1announcement1IdGetResponses200ContentApplication1jsonSchemaItemsPropertiesTime,
          ),
          owner: Schema.String,
          price: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          sku: Schema.String,
          status: Schema.String,
          subjectId: Schema.String,
          subjectValue: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductSearchSubjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subjectId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            availability: Schema.optionalKey(Schema.String),
            category: Schema.optionalKey(Schema.String),
            countryCode: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            hasOptions: Schema.optionalKey(Schema.Boolean),
            options: Schema.optionalKey(Schema.Array(Schema.String)),
            price: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
            provider: Schema.optionalKey(Schema.String),
            sku: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductStatusOrderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductUpdateActionOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String, orderId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductOrderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            childOrders: Schema.optionalKey(Schema.Array(Schema.String)),
            data: Schema.optionalKey(Schema.String),
            mimeType: Schema.String,
            productOrderId: Schema.String,
            uri: Schema.String,
          }),
          Schema.Struct({
            data: Schema.Struct({}),
            mimeType: Schema.String,
            productOrderId: Schema.String,
            uri: Schema.String,
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemCountries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            country_code: Schema.optionalKey(Schema.String),
            country_name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemHealth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemPricelist: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            cost_per_unit: Schema.optionalKey(Schema.String),
            max: Schema.optionalKey(Schema.String),
            metric_id: Schema.optionalKey(Schema.String),
            min: Schema.optionalKey(Schema.String),
            sku: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationBasicCheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String, name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          matchStatus: Schema.String,
          name: Schema.String,
          possibleMatch: Schema.String,
          tin: Schema.String,
          validationStatus: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationComprehensiveCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tin: Schema.String,
          name: Schema.String,
          threshold: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          einResult: Schema.String,
          matchedCompanies:
            Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
          tinResult: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TinVerificationNameLookup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          matchStatus: Schema.String,
          possibleMatch: Schema.String,
          tin: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationBasicCheckCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate: Schema.optionalKey(
            Schema.Array(
              Schema.suspend(
                () =>
                  Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
              ),
            ),
          ),
          company: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
            ),
          ),
          confidenceScore: Schema.Number,
          validationStatus: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationComprehensiveCheckCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLeveltwoCheckCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(Schema.String),
          confirmation: Schema.optionalKey(Schema.String),
          level: Schema.String,
          name: Schema.optionalKey(Schema.String),
          validationStatus: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VatVerificationLookupCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            matches: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  company: Schema.optionalKey(
                    Schema.suspend(
                      () =>
                        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
                    ),
                  ),
                  vat: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            searchterm_address: Schema.optionalKey(Schema.String),
            searchterm_country: Schema.optionalKey(Schema.String),
            searchterm_name: Schema.optionalKey(Schema.String),
            timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['validationStatus', 'level'].every((key) => key in input)),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
