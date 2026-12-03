import { Elysia } from 'elysia'
import { BenzingaModel } from './model'

export const benzinga = new Elysia()
  .get('/benzinga/v1/analyst-insights', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.getBenzingaV1AnalystInsightsQuery,
    response: {
      200: BenzingaModel.getBenzingaV1AnalystInsightsResponse200,
      400: BenzingaModel.getBenzingaV1AnalystInsightsResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive database of financial analyst insights and ratings for various publicly traded companies, capturing detailed information about analyst recommendations and price targets.',
      operationId: 'get_benzinga_v1_analyst-insights',
    },
  })
  .get('/benzinga/v1/analysts', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.get_benzinga_v1_analystsQuery,
    response: {
      200: BenzingaModel.get_benzinga_v1_analystsResponse200,
      400: BenzingaModel.get_benzinga_v1_analystsResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive database of financial analysts, containing detailed performance metrics and identification information for individual analysts across various financial firms.',
      operationId: 'get_benzinga_v1_analysts',
    },
  })
  .get('/benzinga/v1/bulls-bears-say', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.getBenzingaV1BullsBearsSayQuery,
    response: {
      200: BenzingaModel.getBenzingaV1BullsBearsSayResponse200,
      400: BenzingaModel.getBenzingaV1BullsBearsSayResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive database of analyst bull and bear case summaries for publicly traded companies, providing concise summaries of both bullish and bearish investment arguments to help investors see both sides of the story before making investment decisions.',
      operationId: 'get_benzinga_v1_bulls-bears-say',
    },
  })
  .get('/benzinga/v1/consensus-ratings/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BenzingaModel.getBenzingaV1ConsensusRatingsTickerParams,
    query: BenzingaModel.getBenzingaV1ConsensusRatingsTickerQuery,
    response: {
      200: BenzingaModel.getBenzingaV1ConsensusRatingsTickerResponse200,
      400: BenzingaModel.getBenzingaV1ConsensusRatingsTickerResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive financial consensus ratings table that aggregates analyst recommendations and price targets for individual stock tickers, capturing detailed rating breakdowns and statistical insights.',
      operationId: 'get_benzinga_v1_consensus-ratings_ticker',
    },
  })
  .get('/benzinga/v1/earnings', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.get_benzinga_v1_earningsQuery,
    response: {
      200: BenzingaModel.get_benzinga_v1_earningsResponse200,
      400: BenzingaModel.get_benzinga_v1_earningsResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'This table contains earnings data from Benzinga, tracking both actual and estimated financial metrics for publicly traded companies. It includes EPS and revenue figures with surprise calculations, along with metadata like fiscal periods, company identifiers, and reporting timestamps.',
      operationId: 'get_benzinga_v1_earnings',
    },
  })
  .get('/benzinga/v1/firms', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.get_benzinga_v1_firmsQuery,
    response: {
      200: BenzingaModel.get_benzinga_v1_firmsResponse200,
      400: BenzingaModel.get_benzinga_v1_firmsResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive database of financial firms, tracking unique identifiers, names, and basic metadata for various financial institutions and research firms.',
      operationId: 'get_benzinga_v1_firms',
    },
  })
  .get('/benzinga/v1/guidance', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.get_benzinga_v1_guidanceQuery,
    response: {
      200: BenzingaModel.get_benzinga_v1_guidanceResponse200,
      400: BenzingaModel.get_benzinga_v1_guidanceResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive database of financial guidance and earnings estimates for various companies, capturing key metrics related to earnings per share (EPS) and revenue projections across different fiscal periods.',
      operationId: 'get_benzinga_v1_guidance',
    },
  })
  .get('/benzinga/v1/ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.get_benzinga_v1_ratingsQuery,
    response: {
      200: BenzingaModel.get_benzinga_v1_ratingsResponse200,
      400: BenzingaModel.get_benzinga_v1_ratingsResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'This table contains analyst ratings and price target data from investment firms, tracking rating changes (upgrades, downgrades, initiates coverage, etc.) and price target adjustments for publicly traded companies. Each record includes the analyst details, company information, current and previous ratings/targets, and metadata like timestamps and Benzinga identifiers.',
      operationId: 'get_benzinga_v1_ratings',
    },
  })
  .get('/benzinga/v2/news', ({ query }) => { throw new Error('Not implemented') }, {
    query: BenzingaModel.get_benzinga_v2_newsQuery,
    response: {
      200: BenzingaModel.get_benzinga_v2_newsResponse200,
      400: BenzingaModel.get_benzinga_v2_newsResponse400,
    },
    detail: {
      tags: ['benzinga'],
      description:
        'A comprehensive news article database from Benzinga, containing detailed information about financial news articles including metadata, content, and associated financial information.',
      operationId: 'get_benzinga_v2_news',
    },
  })
