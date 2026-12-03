import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema = z
  .object({
    aggregatorProviderId: z
      .string()
      .meta({
        description:
          'Provider id (listed in aggregator system) which maps to a account id in GLS system.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Conatiner for aggregator specific information if lead is for an aggregator GLS account.',
  })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1AggregatorInfo' })

export type GoogleAdsHomeservicesLocalservicesV1AggregatorInfo = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema
>

export const GoogleAdsHomeservicesLocalservicesV1AccountReportSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Unique identifier of the GLS account.' })
      .exactOptional(),
    aggregatorInfo: GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.meta({
      description: 'Aggregator specific information related to the account.',
    }).exactOptional(),
    averageFiveStarRating: z
      .number()
      .meta({ description: 'Average review rating score from 1-5 stars.' })
      .exactOptional(),
    averageWeeklyBudget: z
      .number()
      .meta({ description: 'Average weekly budget in the currency code of the account.' })
      .exactOptional(),
    businessName: z.string().meta({ description: 'Business name of the account.' }).exactOptional(),
    currencyCode: z.string().meta({ description: 'Currency code of the account.' }).exactOptional(),
    currentPeriodChargedLeads: z
      .string()
      .meta({
        description: 'Number of charged leads the account received in current specified period.',
      })
      .exactOptional(),
    currentPeriodConnectedPhoneCalls: z
      .string()
      .meta({
        description:
          'Number of connected phone calls (duration over 30s) in current specified period.',
      })
      .exactOptional(),
    currentPeriodPhoneCalls: z
      .string()
      .meta({
        description:
          'Number of phone calls in current specified period, including both connected and unconnected calls.',
      })
      .exactOptional(),
    currentPeriodTotalCost: z
      .number()
      .meta({
        description:
          "Total cost of the account in current specified period in the account's specified currency.",
      })
      .exactOptional(),
    impressionsLastTwoDays: z
      .string()
      .meta({ description: 'Number of impressions that customers have had in the past 2 days.' })
      .exactOptional(),
    phoneLeadResponsiveness: z
      .number()
      .meta({
        description:
          'Phone lead responsiveness of the account for the past 90 days from current date. This is computed by taking the total number of connected calls from charged phone leads and dividing by the total number of calls received.',
      })
      .exactOptional(),
    previousPeriodChargedLeads: z
      .string()
      .meta({
        description: 'Number of charged leads the account received in previous specified period.',
      })
      .exactOptional(),
    previousPeriodConnectedPhoneCalls: z
      .string()
      .meta({
        description:
          'Number of connected phone calls (duration over 30s) in previous specified period.',
      })
      .exactOptional(),
    previousPeriodPhoneCalls: z
      .string()
      .meta({
        description:
          'Number of phone calls in previous specified period, including both connected and unconnected calls.',
      })
      .exactOptional(),
    previousPeriodTotalCost: z
      .number()
      .meta({
        description:
          "Total cost of the account in previous specified period in the account's specified currency.",
      })
      .exactOptional(),
    totalReview: z
      .int32()
      .meta({ description: 'Total number of reviews the account has up to current date.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Account Report of a GLS account identified by their account id containing aggregate data gathered from a particular date range. Next ID: 18',
  })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1AccountReport' })

export type GoogleAdsHomeservicesLocalservicesV1AccountReport = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1AccountReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema = z
  .object({
    bookingAppointmentTimestamp: z
      .string()
      .meta({ description: 'Timestamp of when service is provided by advertiser.' })
      .exactOptional(),
    consumerEmail: z
      .string()
      .meta({ description: 'Consumer email associated with the booking lead.' })
      .exactOptional(),
    consumerPhoneNumber: z
      .string()
      .meta({ description: 'Consumer phone number associated with the booking lead.' })
      .exactOptional(),
    customerName: z
      .string()
      .meta({ description: 'Name of the customer who created the lead.' })
      .exactOptional(),
    jobType: z
      .string()
      .meta({ description: 'The job type of the specified lead.' })
      .exactOptional(),
  })
  .meta({ description: 'Container for booking lead specific information.' })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1BookingLead' })

export type GoogleAdsHomeservicesLocalservicesV1BookingLead = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema = z
  .object({
    consumerPhoneNumber: z
      .string()
      .meta({ description: 'Consumer phone number associated with the message lead.' })
      .exactOptional(),
    customerName: z
      .string()
      .meta({ description: 'Name of the customer who created the lead.' })
      .exactOptional(),
    jobType: z
      .string()
      .meta({ description: 'The job type of the specified lead.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'The postal code of the customer who created the lead.' })
      .exactOptional(),
  })
  .meta({ description: 'Container for message lead specific information.' })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1MessageLead' })

export type GoogleAdsHomeservicesLocalservicesV1MessageLead = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema = z
  .object({
    chargedCallTimestamp: z
      .string()
      .meta({ description: 'Timestamp of the phone call which resulted in a charged phone lead.' })
      .exactOptional(),
    chargedConnectedCallDurationSeconds: z
      .string()
      .meta({ description: 'Duration of the charged phone call in seconds.' })
      .exactOptional(),
    consumerPhoneNumber: z
      .string()
      .meta({ description: 'Consumer phone number associated with the phone lead.' })
      .exactOptional(),
  })
  .meta({ description: 'Container for phone lead specific information.' })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1PhoneLead' })

export type GoogleAdsHomeservicesLocalservicesV1PhoneLead = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema
>

export const GoogleTypeTimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })
  .meta({ ref: 'GoogleTypeTimeZone' })

export type GoogleTypeTimeZone = z.infer<typeof GoogleTypeTimeZoneSchema>

export const GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Identifies account that received the lead.' })
      .exactOptional(),
    aggregatorInfo: GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema.meta({
      description: 'Aggregator specific information related to the lead.',
    }).exactOptional(),
    bookingLead: GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema.meta({
      description: 'More information associated to only booking leads.',
    }).exactOptional(),
    businessName: z
      .string()
      .meta({ description: 'Business name associated to the account.' })
      .exactOptional(),
    chargeStatus: z
      .enum(['CHARGE_STATUS_UNSPECIFIED', 'CHARGED', 'NOT_CHARGED'])
      .meta({ description: 'Whether the lead has been charged.' })
      .exactOptional(),
    currencyCode: z.string().meta({ description: 'Currency code.' }).exactOptional(),
    disputeStatus: z
      .string()
      .meta({ description: 'Dispute status related to the lead.' })
      .exactOptional(),
    geo: z
      .string()
      .meta({ description: "Location of the associated account's home city." })
      .exactOptional(),
    leadCategory: z
      .string()
      .meta({ description: 'Lead category (e.g. hvac, plumber)' })
      .exactOptional(),
    leadCreationTimestamp: z
      .string()
      .meta({ description: 'Timestamp of when the lead was created.' })
      .exactOptional(),
    leadId: z
      .string()
      .meta({ description: 'Unique identifier of a Detailed Lead Report.' })
      .exactOptional(),
    leadPrice: z
      .number()
      .meta({ description: 'Price of the lead (available only after it has been charged).' })
      .exactOptional(),
    leadType: z
      .enum(['LEAD_TYPE_UNSPECIFIED', 'MESSAGE', 'PHONE_CALL', 'BOOKING'])
      .meta({ description: 'Lead type.' })
      .exactOptional(),
    messageLead: GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema.meta({
      description: 'More information associated to only message leads.',
    }).exactOptional(),
    phoneLead: GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema.meta({
      description: 'More information associated to only phone leads.',
    }).exactOptional(),
    timezone: GoogleTypeTimeZoneSchema.meta({
      description: 'Timezone of the particular provider associated to a lead.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Detailed Lead Report of a lead identified by their lead id and contains consumer, account, monetization, and lead data.',
  })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport' })

export type GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema = z
  .object({
    accountReports: z
      .array(GoogleAdsHomeservicesLocalservicesV1AccountReportSchema)
      .meta({
        description: 'List of account reports which maps 1:1 to a particular linked GLS account.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A page of the response received from the SearchAccountReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse' })

export type GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema = z
  .object({
    detailedLeadReports: z
      .array(GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema)
      .meta({
        description: 'List of detailed lead reports uniquely identified by external lead id.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A page of the response received from the SearchDetailedLeadReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  })
  .meta({ ref: 'GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse' })

export type GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse = z.infer<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema
>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
