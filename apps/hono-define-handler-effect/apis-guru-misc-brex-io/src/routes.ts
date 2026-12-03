import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserKeySecurityScheme = { in: 'header', name: 'user_key', type: 'apiKey' }

export const getApiV1CompanyAnnouncementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1CompanyDeepsearchIsinHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      isin: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A list of ISIN numbers seperated by comma (maximum) is 100',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1CompanyDeepsearchLeiNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1CompanyDeepsearchNameCountryNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
})

export const getApiV1CompanyDeepsearchNumberCountryNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, number: Schema.String }),
  ),
})

export const getApiV1CompanyMonitoringChangeTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiV1CompanyMonitoringListHandler = defineHandler({})

export const getApiV1CompanyMonitoringListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV1CompanyMonitoringRegisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      callbackUrl: Schema.String.annotate({ description: 'Callback URL' }),
      changeType: Schema.String.annotate({ description: 'ChangeType to monitor' }),
    }),
  ),
})

export const postApiV1CompanyMonitoringUnregisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1CompanyNotificationListHandler = defineHandler({})

export const getApiV1CompanyNotificationListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1CompanyNotificationRegisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ callbackUrl: Schema.String.annotate({ description: 'Callback URL' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorStatus: Schema.String, notificationId: Schema.String }),
  ),
})

export const postApiV1CompanyNotificationUnregisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1CompanySearchNameCountryNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1CompanySearchNumberCountryNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, number: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
})

export const postApiV1CompanySearchCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company address (or address partial)' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
      number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company registration number' }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company contact phone number' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'Company url' })),
      vat: Schema.optionalKey(Schema.String.annotate({ description: 'Company VAT number' })),
    }),
  ),
})

export const getApiV1CompanyIdAnnouncementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      data: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1CompanyIdSuperCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ lang: Schema.optionalKey(Schema.Literals(['', 'OG', 'EN'])) }),
  ),
})

export const getApiV1CompanyIdDatasetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      dataset: Schema.Literals(['', 'mini', 'master', 'full', 'refresh']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      check_stock_listing: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.Literals(['', 'EN', 'ES', 'FR'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.suspend(
      () =>
        Paths1api1v11company1deepsearch1lei1NumberGetResponses200ContentApplication1jsonSchemaPropertiesCompany,
    ),
  ),
})

export const getApiV1EinVerificationBasicCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1EinVerificationComprehensiveCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ein: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1EinVerificationLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      state: Schema.optionalKey(Schema.String),
      zip: Schema.optionalKey(Schema.String),
      tight: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1IbanVerificationCheckIbanHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ibanNumber: Schema.String.annotate({
        description: 'IBAN number to validate',
        jsonSchemaExamples: ['AT483200000012345864'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ valid: Schema.Boolean })),
})

export const postApiV1IbanVerificationComprehensiveCheckIbanHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ibanNumber: Schema.String.annotate({
        description: 'IBAN number to validate',
        jsonSchemaExamples: ['AT483200000012345864'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1api1v11ibanVerification1checkIbanPostResponses200ContentApplication1jsonSchema,
  ),
})

export const postApiV1NifVerificationBasicCheckCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyAddress: Schema.optionalKey(
        Schema.String.annotate({ description: 'company address lines' }),
      ),
      companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
      nifNumber: Schema.String.annotate({ description: 'NIF number to validate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyName: Schema.optionalKey(Schema.String),
      confidenceScore: Schema.Number,
      nifNumber: Schema.Number,
      validationStatus: Schema.Boolean,
    }),
  ),
})

export const postApiV1NifVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyAddress: Schema.optionalKey(
        Schema.String.annotate({ description: 'company address lines' }),
      ),
      companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
      nifNumber: Schema.String.annotate({ description: 'NIF number to validate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1PepsanctionMonitorListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1PepsanctionMonitorUnregisterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postApiV1PepsanctionMonitorUpdateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Webhook: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
          jsonSchemaExamples: ['null'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1PepsanctionOrderTypeSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.Literals(['', 'B', 'P']), search: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Aliases: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional parameter for declaring alias names when doing a person search (seperated by commas)',
          jsonSchemaExamples: ['null'],
        }),
      ),
      Country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional name of Country to assist in identifying matches based upon location/geography.',
          jsonSchemaExamples: ['null'],
        }),
      ),
      DOB: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional parameter for date of birth name when doing a person search',
          jsonSchemaExamples: ['null'],
        }),
      ),
      FamilyName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional parameter for last name when doing a person search',
          jsonSchemaExamples: ['null'],
        }),
      ),
      Filters: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional parameter for restricting search when doing a person search (seperated by commas)',
          jsonSchemaExamples: ['null'],
        }),
      ),
      GivenName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional parameter for first name when doing a person search',
          jsonSchemaExamples: ['null'],
        }),
      ),
      LEI: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional Legal Entity Identifier for additional business identifier verification.',
          jsonSchemaExamples: ['null'],
        }),
      ),
      Locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional name of City or Locale to assist in identifying matches based upon location/geography.',
          jsonSchemaExamples: ['null'],
        }),
      ),
      Medialists: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional parameter for selecting only specific media lists. By default all lists are queried',
          jsonSchemaExamples: ['NMEDIA'],
        }),
      ),
      MiddleName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional parameter for middle name when doing a person search',
          jsonSchemaExamples: ['null'],
        }),
      ),
      Monitoring: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'If this Pep Sanction Check should be continuesly monitored.',
            jsonSchemaExamples: [false],
          }),
      ),
      Peplists: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional parameter for selecting only specific pep lists. By default all lists are queried',
          jsonSchemaExamples: ['GOV,PEPD,SOE'],
        }),
      ),
      Region: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional name of Region or State to assist in identifying matches based upon location/geography.',
          jsonSchemaExamples: ['null'],
        }),
      ),
      SmartMatch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Optional parameter for enabling SmartMatch to retrieve more results',
            jsonSchemaExamples: [false],
          }),
      ),
      Watchlists: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional parameter for selecting only specific watch lists. By default all lists are queried',
          jsonSchemaExamples: ['SANCTIONS,FINANCE,TERRORISM,CRIME,SMAGOV,OFAC,MEDICAL'],
        }),
      ),
      Webhook: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If Monitoring is enabled this parameter is required. This is where updates will be sent to',
          jsonSchemaExamples: ['null'],
        }),
      ),
    }),
  ),
})

export const getApiV1PepsanctionRetrieveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/json', 'application/pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1ProductAvailabilitySkuSubjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1ProductCatalogCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1ProductNotifierNotifierIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notifierId: Schema.String })),
})

export const postApiV1ProductNotifierOrderIdTypeUriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orderId: Schema.String, type: Schema.String, uri: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1ProductOrderConciergeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name of the company for which a document should be ordered. (Not required if subjectId is given)',
          jsonSchemaExamples: ['null'],
        }),
      ),
      contactEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Contact E-Mail, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
          jsonSchemaExamples: ['null'],
        }),
      ),
      contactPhone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Contact phone, will be contacted if concierge costs are exceeding the threshhold configured on your plan',
          jsonSchemaExamples: ['null'],
        }),
      ),
      costConfirmation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'If the concierge cost should require additional confirmation if a threshold is reached (configured on your plan)',
            jsonSchemaExamples: [false],
          }),
      ),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Two letter ISO code of the country of the company',
          jsonSchemaExamples: ['null'],
        }),
      ),
      financialData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'If you want financial data of the company to be retrieved',
            jsonSchemaExamples: [false],
          }),
      ),
      historicInformation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'If you want historical data of the company to be retrieved',
            jsonSchemaExamples: [false],
          }),
      ),
      informationRequirements: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Requirements on what document or information should be provided. Please be very precise',
          jsonSchemaExamples: ['null'],
        }),
      ),
      locationInvestigation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'If the companies residency should be investigated',
            jsonSchemaExamples: [false],
          }),
      ),
      priority: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Priority of order: standard/express are allowed',
          jsonSchemaExamples: ['standard'],
        }),
      ),
      registerData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'If you want register data of the company to be retrieved',
            jsonSchemaExamples: [false],
          }),
      ),
      registerNumber: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Registration number of the company for which a document should be ordered. (Not required if subjectId is given)',
          jsonSchemaExamples: ['null'],
        }),
      ),
      subjectId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Kompanyid of the company you want to place the order for',
          jsonSchemaExamples: ['null'],
        }),
      ),
    }),
  ),
})

export const postApiV1ProductOrderUboHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      callbackUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional callback URL to which updates about the order will be sent (for instance if credits are exceeded)',
          jsonSchemaExamples: ['null'],
        }),
      ),
      credits: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'Specify a maximum amount of credits which should be used. To disable use -1',
            jsonSchemaExamples: [-1],
          }),
      ),
      includeDocs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Include purchase of register document to ubo report',
            jsonSchemaExamples: [false],
          }),
      ),
      levels: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Define a threshold for different levels of crawling',
          jsonSchemaExamples: ['25,50'],
        }),
      ),
      strategy: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Choose a matching strategy. Available options (FULL,LEVELS)',
          jsonSchemaExamples: ['FULL'],
        }),
      ),
      subjectId: Schema.String.annotate({
        description: 'KYC API Id (32 byte hexid) of the company you want to place the order for',
        jsonSchemaExamples: ['null'],
      }),
    }),
  ),
})

export const postApiV1ProductOrderSkuOptionSubjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sku: Schema.String, option: Schema.String, subjectId: Schema.String }),
  ),
})

export const postApiV1ProductOrderSkuSubjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, subjectId: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1ProductSearchSubjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subjectId: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        provider: Schema.optionalKey(Schema.String),
        sku: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getApiV1ProductStatusOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })),
})

export const postApiV1ProductUpdateActionOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ action: Schema.String, orderId: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      credits: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description: 'Specify an amount of credits which should be added to the order',
            jsonSchemaExamples: [100],
          }),
      ),
    }),
  ),
})

export const getApiV1ProductOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1SystemCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        country_code: Schema.optionalKey(Schema.String),
        country_name: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getApiV1SystemHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getApiV1SystemPricelistHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1TinVerificationBasicCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      matchStatus: Schema.String,
      name: Schema.String,
      possibleMatch: Schema.String,
      tin: Schema.String,
      validationStatus: Schema.String,
    }),
  ),
})

export const getApiV1TinVerificationComprehensiveCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tin: Schema.String,
      name: Schema.String,
      threshold: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      einResult: Schema.String,
      matchedCompanies:
        Paths1api1v11company1search1name1Country1NameGetResponses200ContentApplication1jsonSchema,
      tinResult: Schema.String,
    }),
  ),
})

export const getApiV1TinVerificationNameLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ tin: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ matchStatus: Schema.String, possibleMatch: Schema.String, tin: Schema.String }),
  ),
})

export const postApiV1VatVerificationBasicCheckCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyAddress: Schema.optionalKey(
        Schema.String.annotate({ description: 'company address lines' }),
      ),
      companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
      companyNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'official company number' }),
      ),
      vatNumber: Schema.String.annotate({ description: 'VAT number to validate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1VatVerificationComprehensiveCheckCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      companyAddress: Schema.optionalKey(
        Schema.String.annotate({ description: 'company address lines' }),
      ),
      companyName: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
      companyNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'official company number' }),
      ),
      vatNumber: Schema.String.annotate({ description: 'VAT number to validate' }),
    }),
  ),
})

export const postApiV1VatVerificationLeveltwoCheckCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirmation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'If a confirmation document should be ordered' }),
      ),
      vatNumber: Schema.String.annotate({ description: 'VAT number to validate' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(Schema.String),
      confirmation: Schema.optionalKey(Schema.String),
      level: Schema.String,
      name: Schema.optionalKey(Schema.String),
      validationStatus: Schema.Boolean,
    }),
  ),
})

export const postApiV1VatVerificationLookupCountryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company address', jsonSchemaExamples: ['null'] }),
      ),
      name: Schema.String.annotate({ description: 'Company name', jsonSchemaExamples: ['null'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})
