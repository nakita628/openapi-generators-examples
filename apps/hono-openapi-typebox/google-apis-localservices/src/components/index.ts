import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema = Type.Object(
  {
    aggregatorProviderId: Type.Optional(
      Type.String({
        description:
          'Provider id (listed in aggregator system) which maps to a account id in GLS system.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1AggregatorInfo',
    description:
      'Conatiner for aggregator specific information if lead is for an aggregator GLS account.',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1AggregatorInfo = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema
>

export const GoogleAdsHomeservicesLocalservicesV1AccountReportSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Unique identifier of the GLS account.' })),
    aggregatorInfo: Type.Optional(GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema),
    averageFiveStarRating: Type.Optional(
      Type.Number({ description: 'Average review rating score from 1-5 stars.' }),
    ),
    averageWeeklyBudget: Type.Optional(
      Type.Number({ description: 'Average weekly budget in the currency code of the account.' }),
    ),
    businessName: Type.Optional(Type.String({ description: 'Business name of the account.' })),
    currencyCode: Type.Optional(Type.String({ description: 'Currency code of the account.' })),
    currentPeriodChargedLeads: Type.Optional(
      Type.String({
        description: 'Number of charged leads the account received in current specified period.',
      }),
    ),
    currentPeriodConnectedPhoneCalls: Type.Optional(
      Type.String({
        description:
          'Number of connected phone calls (duration over 30s) in current specified period.',
      }),
    ),
    currentPeriodPhoneCalls: Type.Optional(
      Type.String({
        description:
          'Number of phone calls in current specified period, including both connected and unconnected calls.',
      }),
    ),
    currentPeriodTotalCost: Type.Optional(
      Type.Number({
        description:
          "Total cost of the account in current specified period in the account's specified currency.",
      }),
    ),
    impressionsLastTwoDays: Type.Optional(
      Type.String({
        description: 'Number of impressions that customers have had in the past 2 days.',
      }),
    ),
    phoneLeadResponsiveness: Type.Optional(
      Type.Number({
        description:
          'Phone lead responsiveness of the account for the past 90 days from current date. This is computed by taking the total number of connected calls from charged phone leads and dividing by the total number of calls received.',
      }),
    ),
    previousPeriodChargedLeads: Type.Optional(
      Type.String({
        description: 'Number of charged leads the account received in previous specified period.',
      }),
    ),
    previousPeriodConnectedPhoneCalls: Type.Optional(
      Type.String({
        description:
          'Number of connected phone calls (duration over 30s) in previous specified period.',
      }),
    ),
    previousPeriodPhoneCalls: Type.Optional(
      Type.String({
        description:
          'Number of phone calls in previous specified period, including both connected and unconnected calls.',
      }),
    ),
    previousPeriodTotalCost: Type.Optional(
      Type.Number({
        description:
          "Total cost of the account in previous specified period in the account's specified currency.",
      }),
    ),
    totalReview: Type.Optional(
      Type.Integer({ description: 'Total number of reviews the account has up to current date.' }),
    ),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1AccountReport',
    description:
      'An Account Report of a GLS account identified by their account id containing aggregate data gathered from a particular date range. Next ID: 18',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1AccountReport = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1AccountReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema = Type.Object(
  {
    bookingAppointmentTimestamp: Type.Optional(
      Type.String({ description: 'Timestamp of when service is provided by advertiser.' }),
    ),
    consumerEmail: Type.Optional(
      Type.String({ description: 'Consumer email associated with the booking lead.' }),
    ),
    consumerPhoneNumber: Type.Optional(
      Type.String({ description: 'Consumer phone number associated with the booking lead.' }),
    ),
    customerName: Type.Optional(
      Type.String({ description: 'Name of the customer who created the lead.' }),
    ),
    jobType: Type.Optional(Type.String({ description: 'The job type of the specified lead.' })),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1BookingLead',
    description: 'Container for booking lead specific information.',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1BookingLead = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema = Type.Object(
  {
    consumerPhoneNumber: Type.Optional(
      Type.String({ description: 'Consumer phone number associated with the message lead.' }),
    ),
    customerName: Type.Optional(
      Type.String({ description: 'Name of the customer who created the lead.' }),
    ),
    jobType: Type.Optional(Type.String({ description: 'The job type of the specified lead.' })),
    postalCode: Type.Optional(
      Type.String({ description: 'The postal code of the customer who created the lead.' }),
    ),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1MessageLead',
    description: 'Container for message lead specific information.',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1MessageLead = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema
>

export const GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema = Type.Object(
  {
    chargedCallTimestamp: Type.Optional(
      Type.String({
        description: 'Timestamp of the phone call which resulted in a charged phone lead.',
      }),
    ),
    chargedConnectedCallDurationSeconds: Type.Optional(
      Type.String({ description: 'Duration of the charged phone call in seconds.' }),
    ),
    consumerPhoneNumber: Type.Optional(
      Type.String({ description: 'Consumer phone number associated with the phone lead.' }),
    ),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1PhoneLead',
    description: 'Container for phone lead specific information.',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1PhoneLead = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema
>

export const GoogleTypeTimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'GoogleTypeTimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type GoogleTypeTimeZone = Static<typeof GoogleTypeTimeZoneSchema>

export const GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Identifies account that received the lead.' }),
    ),
    aggregatorInfo: Type.Optional(GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema),
    bookingLead: Type.Optional(GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema),
    businessName: Type.Optional(
      Type.String({ description: 'Business name associated to the account.' }),
    ),
    chargeStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHARGE_STATUS_UNSPECIFIED'),
          Type.Literal('CHARGED'),
          Type.Literal('NOT_CHARGED'),
        ],
        { description: 'Whether the lead has been charged.' },
      ),
    ),
    currencyCode: Type.Optional(Type.String({ description: 'Currency code.' })),
    disputeStatus: Type.Optional(
      Type.String({ description: 'Dispute status related to the lead.' }),
    ),
    geo: Type.Optional(
      Type.String({ description: "Location of the associated account's home city." }),
    ),
    leadCategory: Type.Optional(Type.String({ description: 'Lead category (e.g. hvac, plumber)' })),
    leadCreationTimestamp: Type.Optional(
      Type.String({ description: 'Timestamp of when the lead was created.' }),
    ),
    leadId: Type.Optional(
      Type.String({ description: 'Unique identifier of a Detailed Lead Report.' }),
    ),
    leadPrice: Type.Optional(
      Type.Number({ description: 'Price of the lead (available only after it has been charged).' }),
    ),
    leadType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LEAD_TYPE_UNSPECIFIED'),
          Type.Literal('MESSAGE'),
          Type.Literal('PHONE_CALL'),
          Type.Literal('BOOKING'),
        ],
        { description: 'Lead type.' },
      ),
    ),
    messageLead: Type.Optional(GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema),
    phoneLead: Type.Optional(GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema),
    timezone: Type.Optional(GoogleTypeTimeZoneSchema),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport',
    description:
      'A Detailed Lead Report of a lead identified by their lead id and contains consumer, account, monetization, and lead data.',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema = Type.Object(
  {
    accountReports: Type.Optional(
      Type.Array(GoogleAdsHomeservicesLocalservicesV1AccountReportSchema, {
        description: 'List of account reports which maps 1:1 to a particular linked GLS account.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
      }),
    ),
  },
  {
    ref: 'GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse',
    description:
      'A page of the response received from the SearchAccountReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
  },
)

export type GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema
>

export const GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema =
  Type.Object(
    {
      detailedLeadReports: Type.Optional(
        Type.Array(GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema, {
          description: 'List of detailed lead reports uniquely identified by external lead id.',
        }),
      ),
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'Pagination token to retrieve the next page of results. When `next_page_token` is not filled in, there is no next page and the list returned is the last page in the result set.',
        }),
      ),
    },
    {
      ref: 'GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse',
      description:
        'A page of the response received from the SearchDetailedLeadReports method. A paginated response where more pages are available has `next_page_token` set. This token can be used in a subsequent request to retrieve the next request page.',
    },
  )

export type GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse = Static<
  typeof GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
