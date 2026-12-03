import { Elysia } from 'elysia'
import {
  DeliveryErrorSchema,
  DomainSchema,
  FeedbackLoopSchema,
  IpReputationSchema,
  ListDomainsResponseSchema,
  ListTrafficStatsResponseSchema,
  TrafficStatsSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    DeliveryError: DeliveryErrorSchema,
    Domain: DomainSchema,
    FeedbackLoop: FeedbackLoopSchema,
    IpReputation: IpReputationSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    ListTrafficStatsResponse: ListTrafficStatsResponseSchema,
    TrafficStats: TrafficStatsSchema,
  })
  .get('/v1beta1/domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.gmailpostmastertoolsDomainsListQuery,
    response: { 200: 'ListDomainsResponse' },
    detail: {
      tags: ['domains'],
      description:
        'Lists the domains that have been registered by the client. The order of domains in the response is unspecified and non-deterministic. Newly created domains will not necessarily be added to the end of this list.',
      operationId: 'gmailpostmastertools.domains.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/postmaster.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/postmaster.readonly'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gmailpostmastertoolsDomainsTrafficStatsGetParams,
    query: V1beta1Model.gmailpostmastertoolsDomainsTrafficStatsGetQuery,
    response: { 200: 'TrafficStats' },
    detail: {
      tags: ['domains'],
      description:
        'Get traffic statistics for a domain on a specific date. Returns PERMISSION_DENIED if user does not have permission to access TrafficStats for the domain.',
      operationId: 'gmailpostmastertools.domains.trafficStats.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/postmaster.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/postmaster.readonly'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/trafficStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.gmailpostmastertoolsDomainsTrafficStatsListParams,
    query: V1beta1Model.gmailpostmastertoolsDomainsTrafficStatsListQuery,
    response: { 200: 'ListTrafficStatsResponse' },
    detail: {
      tags: ['domains'],
      description:
        'List traffic statistics for all available days. Returns PERMISSION_DENIED if user does not have permission to access TrafficStats for the domain.',
      operationId: 'gmailpostmastertools.domains.trafficStats.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/postmaster.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/postmaster.readonly'],
        },
      ],
    },
  })
