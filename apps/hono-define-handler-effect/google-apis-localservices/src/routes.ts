import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema = Schema.Struct({
  aggregatorProviderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provider id (listed in aggregator system) which maps to a account id in GLS system.',
    }),
  ),
}).annotate({
  description:
    'Conatiner for aggregator specific information if lead is for an aggregator GLS account.',
})

export type GoogleAdsHomeservicesLocalservicesV1AggregatorInfo = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema
>

export const GoogleAdsHomeservicesLocalservicesV1AccountReportSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the GLS account.' }),
  ),
  aggregatorInfo: Schema.optionalKey(
    GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.annotate({
      description: 'Aggregator specific information related to the account.',
    }),
  ),
  averageFiveStarRating: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average review rating score from 1-5 stars.' }),
  ),
  averageWeeklyBudget: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average weekly budget in the currency code of the account.',
    }),
  ),
  businessName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Business name of the account.' }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency code of the account.' }),
  ),
  currentPeriodChargedLeads: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of charged leads the account received in current specified period.',
    }),
  ),
  currentPeriodConnectedPhoneCalls: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of connected phone calls (duration over 30s) in current specified period.',
    }),
  ),
  currentPeriodPhoneCalls: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of phone calls in current specified period, including both connected and unconnected calls.',
    }),
  ),
  currentPeriodTotalCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Total cost of the account in current specified period in the account's specified currency.",
    }),
  ),
  impressionsLastTwoDays: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of impressions that customers have had in the past 2 days.',
    }),
  ),
  phoneLeadResponsiveness: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Phone lead responsiveness of the account for the past 90 days from current date. This is computed by taking the total number of connected calls from charged phone leads and dividing by the total number of calls received.',
    }),
  ),
  previousPeriodChargedLeads: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of charged leads the account received in previous specified period.',
    }),
  ),
  previousPeriodConnectedPhoneCalls: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of connected phone calls (duration over 30s) in previous specified period.',
    }),
  ),
  previousPeriodPhoneCalls: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of phone calls in previous specified period, including both connected and unconnected calls.',
    }),
  ),
  previousPeriodTotalCost: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Total cost of the account in previous specified period in the account's specified currency.",
    }),
  ),
  totalReview: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of reviews the account has up to current date.',
    }),
  ),
}).annotate({
  description:
    'An Account Report of a GLS account identified by their account id containing aggregate data gathered from a particular date range. Next ID: 18',
})

export type GoogleAdsHomeservicesLocalservicesV1AccountReport = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1AccountReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema = Schema.Struct({
  bookingAppointmentTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when service is provided by advertiser.' }),
  ),
  consumerEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Consumer email associated with the booking lead.' }),
  ),
  consumerPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Consumer phone number associated with the booking lead.',
    }),
  ),
  customerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the customer who created the lead.' }),
  ),
  jobType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job type of the specified lead.' }),
  ),
}).annotate({ description: 'Container for booking lead specific information.' })

export type GoogleAdsHomeservicesLocalservicesV1BookingLead = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema = Schema.Struct({
  consumerPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Consumer phone number associated with the message lead.',
    }),
  ),
  customerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the customer who created the lead.' }),
  ),
  jobType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job type of the specified lead.' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The postal code of the customer who created the lead.',
    }),
  ),
}).annotate({ description: 'Container for message lead specific information.' })

export type GoogleAdsHomeservicesLocalservicesV1MessageLead = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema = Schema.Struct({
  chargedCallTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the phone call which resulted in a charged phone lead.',
    }),
  ),
  chargedConnectedCallDurationSeconds: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration of the charged phone call in seconds.' }),
  ),
  consumerPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Consumer phone number associated with the phone lead.',
    }),
  ),
}).annotate({ description: 'Container for phone lead specific information.' })

export type GoogleAdsHomeservicesLocalservicesV1PhoneLead = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema
>

export const GoogleTypeTimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type GoogleTypeTimeZone = Schema.Schema.Type<typeof GoogleTypeTimeZoneSchema>

export const GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies account that received the lead.' }),
  ),
  aggregatorInfo: Schema.optionalKey(
    GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.annotate({
      description: 'Aggregator specific information related to the lead.',
    }),
  ),
  bookingLead: Schema.optionalKey(
    GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema.annotate({
      description: 'More information associated to only booking leads.',
    }),
  ),
  businessName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Business name associated to the account.' }),
  ),
  chargeStatus: Schema.optionalKey(
    Schema.Literals(['CHARGE_STATUS_UNSPECIFIED', 'CHARGED', 'NOT_CHARGED']).annotate({
      description: 'Whether the lead has been charged.',
    }),
  ),
  currencyCode: Schema.optionalKey(Schema.String.annotate({ description: 'Currency code.' })),
  disputeStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dispute status related to the lead.' }),
  ),
  geo: Schema.optionalKey(
    Schema.String.annotate({ description: "Location of the associated account's home city." }),
  ),
  leadCategory: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead category (e.g. hvac, plumber)' }),
  ),
  leadCreationTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the lead was created.' }),
  ),
  leadId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of a Detailed Lead Report.' }),
  ),
  leadPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Price of the lead (available only after it has been charged).',
    }),
  ),
  leadType: Schema.optionalKey(
    Schema.Literals(['LEAD_TYPE_UNSPECIFIED', 'MESSAGE', 'PHONE_CALL', 'BOOKING']).annotate({
      description: 'Lead type.',
    }),
  ),
  messageLead: Schema.optionalKey(
    GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema.annotate({
      description: 'More information associated to only message leads.',
    }),
  ),
  phoneLead: Schema.optionalKey(
    GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema.annotate({
      description: 'More information associated to only phone leads.',
    }),
  ),
  timezone: Schema.optionalKey(
    GoogleTypeTimeZoneSchema.annotate({
      description: 'Timezone of the particular provider associated to a lead.',
    }),
  ),
}).annotate({
  description:
    'A Detailed Lead Report of a lead identified by their lead id and contains consumer, account, monetization, and lead data.',
})

export type GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema = Schema.Struct(
  {
    accountReports: Schema.optionalKey(
      Schema.Array(GoogleAdsHomeservicesLocalservicesV1AccountReportSchema).annotate({
        description: 'List of account reports which maps 1:1 to a particular linked GLS account.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      }),
    ),
  },
).annotate({
  description:
    'A page of the response received from the SearchAccountReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
})

export type GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse = Schema.Schema.Type<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema =
  Schema.Struct({
    detailedLeadReports: Schema.optionalKey(
      Schema.Array(GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema).annotate({
        description: 'List of detailed lead reports uniquely identified by external lead id.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      }),
    ),
  }).annotate({
    description:
      'A page of the response received from the SearchDetailedLeadReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  })

export type GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse =
  Schema.Schema.Type<
    typeof GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema
  >

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/adwords':
          'See, edit, create, and delete your Google Ads accounts and data.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/adwords':
          'See, edit, create, and delete your Google Ads accounts and data.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1AccountReportsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'endDate.day': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'endDate.month': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'endDate.year': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      'startDate.day': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'startDate.month': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'startDate.year': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
  ),
})

export const getV1DetailedLeadReportsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'endDate.day': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'endDate.month': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'endDate.year': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      'startDate.day': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'startDate.month': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'startDate.year': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
  ),
})
