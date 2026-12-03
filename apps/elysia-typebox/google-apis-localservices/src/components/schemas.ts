import { t } from 'elysia'

export const GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema = t.Object(
  {
    aggregatorProviderId: t.Optional(
      t.String({
        description:
          'Provider id (listed in aggregator system) which maps to a account id in GLS system.',
      }),
    ),
  },
  {
    description:
      'Conatiner for aggregator specific information if lead is for an aggregator GLS account.',
  },
)

export const GoogleAdsHomeservicesLocalservicesV1AccountReportSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Unique identifier of the GLS account.' })),
    aggregatorInfo: t.Optional(GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema),
    averageFiveStarRating: t.Optional(
      t.Number({ format: 'double', description: 'Average review rating score from 1-5 stars.' }),
    ),
    averageWeeklyBudget: t.Optional(
      t.Number({
        format: 'double',
        description: 'Average weekly budget in the currency code of the account.',
      }),
    ),
    businessName: t.Optional(t.String({ description: 'Business name of the account.' })),
    currencyCode: t.Optional(t.String({ description: 'Currency code of the account.' })),
    currentPeriodChargedLeads: t.Optional(
      t.String({
        description: 'Number of charged leads the account received in current specified period.',
      }),
    ),
    currentPeriodConnectedPhoneCalls: t.Optional(
      t.String({
        description:
          'Number of connected phone calls (duration over 30s) in current specified period.',
      }),
    ),
    currentPeriodPhoneCalls: t.Optional(
      t.String({
        description:
          'Number of phone calls in current specified period, including both connected and unconnected calls.',
      }),
    ),
    currentPeriodTotalCost: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Total cost of the account in current specified period in the account's specified currency.",
      }),
    ),
    impressionsLastTwoDays: t.Optional(
      t.String({
        description: 'Number of impressions that customers have had in the past 2 days.',
      }),
    ),
    phoneLeadResponsiveness: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Phone lead responsiveness of the account for the past 90 days from current date. This is computed by taking the total number of connected calls from charged phone leads and dividing by the total number of calls received.',
      }),
    ),
    previousPeriodChargedLeads: t.Optional(
      t.String({
        description: 'Number of charged leads the account received in previous specified period.',
      }),
    ),
    previousPeriodConnectedPhoneCalls: t.Optional(
      t.String({
        description:
          'Number of connected phone calls (duration over 30s) in previous specified period.',
      }),
    ),
    previousPeriodPhoneCalls: t.Optional(
      t.String({
        description:
          'Number of phone calls in previous specified period, including both connected and unconnected calls.',
      }),
    ),
    previousPeriodTotalCost: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Total cost of the account in previous specified period in the account's specified currency.",
      }),
    ),
    totalReview: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of reviews the account has up to current date.',
      }),
    ),
  },
  {
    description:
      'An Account Report of a GLS account identified by their account id containing aggregate data gathered from a particular date range. Next ID: 18',
  },
)

export const GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema = t.Object(
  {
    bookingAppointmentTimestamp: t.Optional(
      t.String({ description: 'Timestamp of when service is provided by advertiser.' }),
    ),
    consumerEmail: t.Optional(
      t.String({ description: 'Consumer email associated with the booking lead.' }),
    ),
    consumerPhoneNumber: t.Optional(
      t.String({ description: 'Consumer phone number associated with the booking lead.' }),
    ),
    customerName: t.Optional(
      t.String({ description: 'Name of the customer who created the lead.' }),
    ),
    jobType: t.Optional(t.String({ description: 'The job type of the specified lead.' })),
  },
  { description: 'Container for booking lead specific information.' },
)

export const GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema = t.Object(
  {
    consumerPhoneNumber: t.Optional(
      t.String({ description: 'Consumer phone number associated with the message lead.' }),
    ),
    customerName: t.Optional(
      t.String({ description: 'Name of the customer who created the lead.' }),
    ),
    jobType: t.Optional(t.String({ description: 'The job type of the specified lead.' })),
    postalCode: t.Optional(
      t.String({ description: 'The postal code of the customer who created the lead.' }),
    ),
  },
  { description: 'Container for message lead specific information.' },
)

export const GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema = t.Object(
  {
    chargedCallTimestamp: t.Optional(
      t.String({
        description: 'Timestamp of the phone call which resulted in a charged phone lead.',
      }),
    ),
    chargedConnectedCallDurationSeconds: t.Optional(
      t.String({ description: 'Duration of the charged phone call in seconds.' }),
    ),
    consumerPhoneNumber: t.Optional(
      t.String({ description: 'Consumer phone number associated with the phone lead.' }),
    ),
  },
  { description: 'Container for phone lead specific information.' },
)

export const GoogleTypeTimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: t.Optional(
      t.String({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' }),
    ),
  },
  {
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export const GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Identifies account that received the lead.' })),
    aggregatorInfo: t.Optional(GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema),
    bookingLead: t.Optional(GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema),
    businessName: t.Optional(t.String({ description: 'Business name associated to the account.' })),
    chargeStatus: t.Optional(
      t.UnionEnum(['CHARGE_STATUS_UNSPECIFIED', 'CHARGED', 'NOT_CHARGED'], {
        description: 'Whether the lead has been charged.',
        default: undefined,
      }),
    ),
    currencyCode: t.Optional(t.String({ description: 'Currency code.' })),
    disputeStatus: t.Optional(t.String({ description: 'Dispute status related to the lead.' })),
    geo: t.Optional(t.String({ description: "Location of the associated account's home city." })),
    leadCategory: t.Optional(t.String({ description: 'Lead category (e.g. hvac, plumber)' })),
    leadCreationTimestamp: t.Optional(
      t.String({ description: 'Timestamp of when the lead was created.' }),
    ),
    leadId: t.Optional(t.String({ description: 'Unique identifier of a Detailed Lead Report.' })),
    leadPrice: t.Optional(
      t.Number({
        format: 'double',
        description: 'Price of the lead (available only after it has been charged).',
      }),
    ),
    leadType: t.Optional(
      t.UnionEnum(['LEAD_TYPE_UNSPECIFIED', 'MESSAGE', 'PHONE_CALL', 'BOOKING'], {
        description: 'Lead type.',
        default: undefined,
      }),
    ),
    messageLead: t.Optional(GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema),
    phoneLead: t.Optional(GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema),
    timezone: t.Optional(GoogleTypeTimeZoneSchema),
  },
  {
    description:
      'A Detailed Lead Report of a lead identified by their lead id and contains consumer, account, monetization, and lead data.',
  },
)

export const GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema = t.Object(
  {
    accountReports: t.Optional(
      t.Array(GoogleAdsHomeservicesLocalservicesV1AccountReportSchema, {
        description: 'List of account reports which maps 1:1 to a particular linked GLS account.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      }),
    ),
  },
  {
    description:
      'A page of the response received from the SearchAccountReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  },
)

export const GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema = t.Object(
  {
    detailedLeadReports: t.Optional(
      t.Array(GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema, {
        description: 'List of detailed lead reports uniquely identified by external lead id.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      }),
    ),
  },
  {
    description:
      'A page of the response received from the SearchDetailedLeadReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  },
)
