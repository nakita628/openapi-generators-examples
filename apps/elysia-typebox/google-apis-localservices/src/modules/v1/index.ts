import { Elysia } from 'elysia'
import {
  GoogleAdsHomeservicesLocalservicesV1AccountReportSchema,
  GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema,
  GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema,
  GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema,
  GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema,
  GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema,
  GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
  GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
  GoogleTypeTimeZoneSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleAdsHomeservicesLocalservicesV1AccountReport:
      GoogleAdsHomeservicesLocalservicesV1AccountReportSchema,
    GoogleAdsHomeservicesLocalservicesV1AggregatorInfo:
      GoogleAdsHomeservicesLocalservicesV1AggregatorInfoSchema,
    GoogleAdsHomeservicesLocalservicesV1BookingLead:
      GoogleAdsHomeservicesLocalservicesV1BookingLeadSchema,
    GoogleAdsHomeservicesLocalservicesV1DetailedLeadReport:
      GoogleAdsHomeservicesLocalservicesV1DetailedLeadReportSchema,
    GoogleAdsHomeservicesLocalservicesV1MessageLead:
      GoogleAdsHomeservicesLocalservicesV1MessageLeadSchema,
    GoogleAdsHomeservicesLocalservicesV1PhoneLead:
      GoogleAdsHomeservicesLocalservicesV1PhoneLeadSchema,
    GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse:
      GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
    GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse:
      GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
    GoogleTypeTimeZone: GoogleTypeTimeZoneSchema,
  })
  .get('/v1/accountReports:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.localservicesAccountReportsSearchQuery,
    response: { 200: 'GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponse' },
    detail: {
      tags: ['accountReports'],
      description:
        'Get account reports containing aggregate account data of all linked GLS accounts. Caller needs to provide their manager customer id and the associated auth credential that allows them read permissions on their linked accounts.',
      operationId: 'localservices.accountReports.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adwords'],
          Oauth2c: ['https://www.googleapis.com/auth/adwords'],
        },
      ],
    },
  })
  .get('/v1/detailedLeadReports:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.localservicesDetailedLeadReportsSearchQuery,
    response: { 200: 'GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponse' },
    detail: {
      tags: ['detailedLeadReports'],
      description:
        'Get detailed lead reports containing leads that have been received by all linked GLS accounts. Caller needs to provide their manager customer id and the associated auth credential that allows them read permissions on their linked accounts.',
      operationId: 'localservices.detailedLeadReports.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adwords'],
          Oauth2c: ['https://www.googleapis.com/auth/adwords'],
        },
      ],
    },
  })
