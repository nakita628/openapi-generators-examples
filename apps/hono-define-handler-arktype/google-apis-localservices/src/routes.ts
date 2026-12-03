import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema = type({
  'aggregatorProviderId?': type('string').describe(
    'Provider id (listed in aggregator system) which maps to a account id in GLS system.',
  ),
}).describe(
  'Conatiner for aggregator specific information if lead is for an aggregator GLS account.',
)

export type GoogleAdsHomeservicesLocalservicesV1AggregatorInfo =
  typeof GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1AccountReportSchema = type({
  'accountId?': type('string').describe('Unique identifier of the GLS account.'),
  'aggregatorInfo?': GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.describe(
    'Aggregator specific information related to the account.',
  ),
  'averageFiveStarRating?': type('number').describe('Average review rating score from 1-5 stars.'),
  'averageWeeklyBudget?': type('number').describe(
    'Average weekly budget in the currency code of the account.',
  ),
  'businessName?': type('string').describe('Business name of the account.'),
  'currencyCode?': type('string').describe('Currency code of the account.'),
  'currentPeriodChargedLeads?': type('string').describe(
    'Number of charged leads the account received in current specified period.',
  ),
  'currentPeriodConnectedPhoneCalls?': type('string').describe(
    'Number of connected phone calls (duration over 30s) in current specified period.',
  ),
  'currentPeriodPhoneCalls?': type('string').describe(
    'Number of phone calls in current specified period, including both connected and unconnected calls.',
  ),
  'currentPeriodTotalCost?': type('number').describe(
    "Total cost of the account in current specified period in the account's specified currency.",
  ),
  'impressionsLastTwoDays?': type('string').describe(
    'Number of impressions that customers have had in the past 2 days.',
  ),
  'phoneLeadResponsiveness?': type('number').describe(
    'Phone lead responsiveness of the account for the past 90 days from current date. This is computed by taking the total number of connected calls from charged phone leads and dividing by the total number of calls received.',
  ),
  'previousPeriodChargedLeads?': type('string').describe(
    'Number of charged leads the account received in previous specified period.',
  ),
  'previousPeriodConnectedPhoneCalls?': type('string').describe(
    'Number of connected phone calls (duration over 30s) in previous specified period.',
  ),
  'previousPeriodPhoneCalls?': type('string').describe(
    'Number of phone calls in previous specified period, including both connected and unconnected calls.',
  ),
  'previousPeriodTotalCost?': type('number').describe(
    "Total cost of the account in previous specified period in the account's specified currency.",
  ),
  'totalReview?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of reviews the account has up to current date.',
  ),
}).describe(
  'An Account Report of a GLS account identified by their account id containing aggregate data gathered from a particular date range. Next ID: 18',
)

export type GoogleAdsHomeservicesLocalservicesV1AccountReport =
  typeof GoogleAdsHomeservicesLocalservicesV1AccountReportSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema = type({
  'bookingAppointmentTimestamp?': type('string').describe(
    'Timestamp of when service is provided by advertiser.',
  ),
  'consumerEmail?': type('string').describe('Consumer email associated with the booking lead.'),
  'consumerPhoneNumber?': type('string').describe(
    'Consumer phone number associated with the booking lead.',
  ),
  'customerName?': type('string').describe('Name of the customer who created the lead.'),
  'jobType?': type('string').describe('The job type of the specified lead.'),
}).describe('Container for booking lead specific information.')

export type GoogleAdsHomeservicesLocalservicesV1BookingLead =
  typeof GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema = type({
  'consumerPhoneNumber?': type('string').describe(
    'Consumer phone number associated with the message lead.',
  ),
  'customerName?': type('string').describe('Name of the customer who created the lead.'),
  'jobType?': type('string').describe('The job type of the specified lead.'),
  'postalCode?': type('string').describe('The postal code of the customer who created the lead.'),
}).describe('Container for message lead specific information.')

export type GoogleAdsHomeservicesLocalservicesV1MessageLead =
  typeof GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema = type({
  'chargedCallTimestamp?': type('string').describe(
    'Timestamp of the phone call which resulted in a charged phone lead.',
  ),
  'chargedConnectedCallDurationSeconds?': type('string').describe(
    'Duration of the charged phone call in seconds.',
  ),
  'consumerPhoneNumber?': type('string').describe(
    'Consumer phone number associated with the phone lead.',
  ),
}).describe('Container for phone lead specific information.')

export type GoogleAdsHomeservicesLocalservicesV1PhoneLead =
  typeof GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema.infer

export const GoogleTypeTimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
}).describe(
  'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
)

export type GoogleTypeTimeZone = typeof GoogleTypeTimeZoneSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema = type({
  'accountId?': type('string').describe('Identifies account that received the lead.'),
  'aggregatorInfo?': GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.describe(
    'Aggregator specific information related to the lead.',
  ),
  'bookingLead?': GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema.describe(
    'More information associated to only booking leads.',
  ),
  'businessName?': type('string').describe('Business name associated to the account.'),
  'chargeStatus?': type("'CHARGE_STATUS_UNSPECIFIED' | 'CHARGED' | 'NOT_CHARGED'").describe(
    'Whether the lead has been charged.',
  ),
  'currencyCode?': type('string').describe('Currency code.'),
  'disputeStatus?': type('string').describe('Dispute status related to the lead.'),
  'geo?': type('string').describe("Location of the associated account's home city."),
  'leadCategory?': type('string').describe('Lead category (e.g. hvac, plumber)'),
  'leadCreationTimestamp?': type('string').describe('Timestamp of when the lead was created.'),
  'leadId?': type('string').describe('Unique identifier of a Detailed Lead Report.'),
  'leadPrice?': type('number').describe(
    'Price of the lead (available only after it has been charged).',
  ),
  'leadType?': type("'LEAD_TYPE_UNSPECIFIED' | 'MESSAGE' | 'PHONE_CALL' | 'BOOKING'").describe(
    'Lead type.',
  ),
  'messageLead?': GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema.describe(
    'More information associated to only message leads.',
  ),
  'phoneLead?': GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema.describe(
    'More information associated to only phone leads.',
  ),
  'timezone?': GoogleTypeTimeZoneSchema.describe(
    'Timezone of the particular provider associated to a lead.',
  ),
}).describe(
  'A Detailed Lead Report of a lead identified by their lead id and contains consumer, account, monetization, and lead data.',
)

export type GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport =
  typeof GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema = type({
  'accountReports?': type(GoogleAdsHomeservicesLocalservicesV1AccountReportSchema)
    .array()
    .describe('List of account reports which maps 1:1 to a particular linked GLS account.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
  ),
}).describe(
  'A page of the response received from the SearchAccountReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
)

export type GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse =
  typeof GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema.infer

export const GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema = type({
  'detailedLeadReports?': type(GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema)
    .array()
    .describe('List of detailed lead reports uniquely identified by external lead id.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
  ),
}).describe(
  'A page of the response received from the SearchDetailedLeadReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
)

export type GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse =
  typeof GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
      'startDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema['~standard'],
  },
})

export const getV1DetailedLeadReportsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
      'startDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema['~standard'],
  },
})
