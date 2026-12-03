import { Elysia } from 'elysia'
import { EtfGlobalModel } from './model'

export const etfGlobal = new Elysia()
  .get('/etf-global/v1/analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfGlobalModel.getEtfGlobalV1AnalyticsQuery,
    response: {
      200: EtfGlobalModel.getEtfGlobalV1AnalyticsResponse200,
      400: EtfGlobalModel.getEtfGlobalV1AnalyticsResponse400,
    },
    detail: {
      tags: ['etfglobal'],
      description:
        'ETF Global analytics data containing risk scores, reward metrics, and quantitative analysis for ETF composite tickers.',
      operationId: 'get_etf-global_v1_analytics',
    },
  })
  .get('/etf-global/v1/constituents', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfGlobalModel.getEtfGlobalV1ConstituentsQuery,
    response: {
      200: EtfGlobalModel.getEtfGlobalV1ConstituentsResponse200,
      400: EtfGlobalModel.getEtfGlobalV1ConstituentsResponse400,
    },
    detail: {
      tags: ['etfglobal'],
      description:
        'ETF Global constituents data containing detailed information about the securities held within ETFs, including weights, market values, and security identifiers.',
      operationId: 'get_etf-global_v1_constituents',
    },
  })
  .get('/etf-global/v1/fund-flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfGlobalModel.getEtfGlobalV1FundFlowsQuery,
    response: {
      200: EtfGlobalModel.getEtfGlobalV1FundFlowsResponse200,
      400: EtfGlobalModel.getEtfGlobalV1FundFlowsResponse400,
    },
    detail: {
      tags: ['etfglobal'],
      description:
        'ETF Global fund flow data containing information about ETF share movements, net asset values, and fund flow metrics.',
      operationId: 'get_etf-global_v1_fund-flows',
    },
  })
  .get('/etf-global/v1/profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfGlobalModel.getEtfGlobalV1ProfilesQuery,
    response: {
      200: EtfGlobalModel.getEtfGlobalV1ProfilesResponse200,
      400: EtfGlobalModel.getEtfGlobalV1ProfilesResponse400,
    },
    detail: {
      tags: ['etfglobal'],
      description:
        'ETF Global industry profile data containing comprehensive ETF metadata including financial metrics, operational details, and exposure information.',
      operationId: 'get_etf-global_v1_profiles',
    },
  })
  .get('/etf-global/v1/taxonomies', ({ query }) => { throw new Error('Not implemented') }, {
    query: EtfGlobalModel.getEtfGlobalV1TaxonomiesQuery,
    response: {
      200: EtfGlobalModel.getEtfGlobalV1TaxonomiesResponse200,
      400: EtfGlobalModel.getEtfGlobalV1TaxonomiesResponse400,
    },
    detail: {
      tags: ['etfglobal'],
      description:
        'ETF Global taxonomy data containing detailed classification and categorization information for ETFs including investment strategy, methodology, and structural characteristics.',
      operationId: 'get_etf-global_v1_taxonomies',
    },
  })
