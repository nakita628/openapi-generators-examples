import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema = v.pipe(
  v.partial(
    v.object({
      aggregatorProviderId: v.pipe(
        v.string(),
        v.description(
          'Provider id (listed in aggregator system) which maps to a account id in GLS system.',
        ),
      ),
    }),
  ),
  v.description(
    'Conatiner for aggregator specific information if lead is for an aggregator GLS account.',
  ),
)

export type GoogleAdsHomeservicesLocalservicesV1AggregatorInfo = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema
>

export const GoogleAdsHomeservicesLocalservicesV1AccountReportSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Unique identifier of the GLS account.')),
      aggregatorInfo: v.pipe(
        GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema,
        v.description('Aggregator specific information related to the account.'),
      ),
      averageFiveStarRating: v.pipe(
        v.number(),
        v.description('Average review rating score from 1-5 stars.'),
      ),
      averageWeeklyBudget: v.pipe(
        v.number(),
        v.description('Average weekly budget in the currency code of the account.'),
      ),
      businessName: v.pipe(v.string(), v.description('Business name of the account.')),
      currencyCode: v.pipe(v.string(), v.description('Currency code of the account.')),
      currentPeriodChargedLeads: v.pipe(
        v.string(),
        v.description('Number of charged leads the account received in current specified period.'),
      ),
      currentPeriodConnectedPhoneCalls: v.pipe(
        v.string(),
        v.description(
          'Number of connected phone calls (duration over 30s) in current specified period.',
        ),
      ),
      currentPeriodPhoneCalls: v.pipe(
        v.string(),
        v.description(
          'Number of phone calls in current specified period, including both connected and unconnected calls.',
        ),
      ),
      currentPeriodTotalCost: v.pipe(
        v.number(),
        v.description(
          "Total cost of the account in current specified period in the account's specified currency.",
        ),
      ),
      impressionsLastTwoDays: v.pipe(
        v.string(),
        v.description('Number of impressions that customers have had in the past 2 days.'),
      ),
      phoneLeadResponsiveness: v.pipe(
        v.number(),
        v.description(
          'Phone lead responsiveness of the account for the past 90 days from current date. This is computed by taking the total number of connected calls from charged phone leads and dividing by the total number of calls received.',
        ),
      ),
      previousPeriodChargedLeads: v.pipe(
        v.string(),
        v.description('Number of charged leads the account received in previous specified period.'),
      ),
      previousPeriodConnectedPhoneCalls: v.pipe(
        v.string(),
        v.description(
          'Number of connected phone calls (duration over 30s) in previous specified period.',
        ),
      ),
      previousPeriodPhoneCalls: v.pipe(
        v.string(),
        v.description(
          'Number of phone calls in previous specified period, including both connected and unconnected calls.',
        ),
      ),
      previousPeriodTotalCost: v.pipe(
        v.number(),
        v.description(
          "Total cost of the account in previous specified period in the account's specified currency.",
        ),
      ),
      totalReview: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of reviews the account has up to current date.'),
      ),
    }),
  ),
  v.description(
    'An Account Report of a GLS account identified by their account id containing aggregate data gathered from a particular date range. Next ID: 18',
  ),
)

export type GoogleAdsHomeservicesLocalservicesV1AccountReport = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1AccountReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema = v.pipe(
  v.partial(
    v.object({
      bookingAppointmentTimestamp: v.pipe(
        v.string(),
        v.description('Timestamp of when service is provided by advertiser.'),
      ),
      consumerEmail: v.pipe(
        v.string(),
        v.description('Consumer email associated with the booking lead.'),
      ),
      consumerPhoneNumber: v.pipe(
        v.string(),
        v.description('Consumer phone number associated with the booking lead.'),
      ),
      customerName: v.pipe(v.string(), v.description('Name of the customer who created the lead.')),
      jobType: v.pipe(v.string(), v.description('The job type of the specified lead.')),
    }),
  ),
  v.description('Container for booking lead specific information.'),
)

export type GoogleAdsHomeservicesLocalservicesV1BookingLead = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema = v.pipe(
  v.partial(
    v.object({
      consumerPhoneNumber: v.pipe(
        v.string(),
        v.description('Consumer phone number associated with the message lead.'),
      ),
      customerName: v.pipe(v.string(), v.description('Name of the customer who created the lead.')),
      jobType: v.pipe(v.string(), v.description('The job type of the specified lead.')),
      postalCode: v.pipe(
        v.string(),
        v.description('The postal code of the customer who created the lead.'),
      ),
    }),
  ),
  v.description('Container for message lead specific information.'),
)

export type GoogleAdsHomeservicesLocalservicesV1MessageLead = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema = v.pipe(
  v.partial(
    v.object({
      chargedCallTimestamp: v.pipe(
        v.string(),
        v.description('Timestamp of the phone call which resulted in a charged phone lead.'),
      ),
      chargedConnectedCallDurationSeconds: v.pipe(
        v.string(),
        v.description('Duration of the charged phone call in seconds.'),
      ),
      consumerPhoneNumber: v.pipe(
        v.string(),
        v.description('Consumer phone number associated with the phone lead.'),
      ),
    }),
  ),
  v.description('Container for phone lead specific information.'),
)

export type GoogleAdsHomeservicesLocalservicesV1PhoneLead = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema
>

export const GoogleTypeTimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
      ),
    }),
  ),
  v.description(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  ),
)

export type GoogleTypeTimeZone = v.InferOutput<typeof GoogleTypeTimeZoneSchema>

export const GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Identifies account that received the lead.')),
      aggregatorInfo: v.pipe(
        GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema,
        v.description('Aggregator specific information related to the lead.'),
      ),
      bookingLead: v.pipe(
        GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema,
        v.description('More information associated to only booking leads.'),
      ),
      businessName: v.pipe(v.string(), v.description('Business name associated to the account.')),
      chargeStatus: v.pipe(
        v.picklist(['CHARGE_STATUS_UNSPECIFIED', 'CHARGED', 'NOT_CHARGED']),
        v.description('Whether the lead has been charged.'),
      ),
      currencyCode: v.pipe(v.string(), v.description('Currency code.')),
      disputeStatus: v.pipe(v.string(), v.description('Dispute status related to the lead.')),
      geo: v.pipe(v.string(), v.description("Location of the associated account's home city.")),
      leadCategory: v.pipe(v.string(), v.description('Lead category (e.g. hvac, plumber)')),
      leadCreationTimestamp: v.pipe(
        v.string(),
        v.description('Timestamp of when the lead was created.'),
      ),
      leadId: v.pipe(v.string(), v.description('Unique identifier of a Detailed Lead Report.')),
      leadPrice: v.pipe(
        v.number(),
        v.description('Price of the lead (available only after it has been charged).'),
      ),
      leadType: v.pipe(
        v.picklist(['LEAD_TYPE_UNSPECIFIED', 'MESSAGE', 'PHONE_CALL', 'BOOKING']),
        v.description('Lead type.'),
      ),
      messageLead: v.pipe(
        GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema,
        v.description('More information associated to only message leads.'),
      ),
      phoneLead: v.pipe(
        GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema,
        v.description('More information associated to only phone leads.'),
      ),
      timezone: v.pipe(
        GoogleTypeTimeZoneSchema,
        v.description('Timezone of the particular provider associated to a lead.'),
      ),
    }),
  ),
  v.description(
    'A Detailed Lead Report of a lead identified by their lead id and contains consumer, account, monetization, and lead data.',
  ),
)

export type GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountReports: v.pipe(
        v.array(GoogleAdsHomeservicesLocalservicesV1AccountReportSchema),
        v.description('List of account reports which maps 1:1 to a particular linked GLS account.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
        ),
      ),
    }),
  ),
  v.description(
    'A page of the response received from the SearchAccountReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  ),
)

export type GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detailedLeadReports: v.pipe(
        v.array(GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema),
        v.description('List of detailed lead reports uniquely identified by external lead id.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
        ),
      ),
    }),
  ),
  v.description(
    'A page of the response received from the SearchDetailedLeadReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  ),
)

export type GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse = v.InferOutput<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'endDate.day': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'endDate.month': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'endDate.year': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
      'startDate.day': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'startDate.month': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'startDate.year': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
})

export const getV1DetailedLeadReportsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'endDate.day': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'endDate.month': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'endDate.year': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
      'startDate.day': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'startDate.month': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'startDate.year': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
})
