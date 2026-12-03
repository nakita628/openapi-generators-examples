import { Elysia } from 'elysia'
import { FedModel } from './model'

export const fed = new Elysia()
  .get('/fed/v1/funding-conditions', ({ query }) => { throw new Error('Not implemented') }, {
    query: FedModel.getFedV1FundingConditionsQuery,
    response: {
      200: FedModel.getFedV1FundingConditionsResponse200,
      400: FedModel.getFedV1FundingConditionsResponse400,
    },
    detail: {
      tags: ['fed'],
      description:
        'Daily U.S. money-market funding conditions from the Federal Reserve and the Federal Reserve Bank of New York, including the Federal Funds Effective Rate, SOFR, OBFR, tri-party general collateral repo rates, Treasury-collateralized overnight reverse repo and repo operation amounts, and commercial paper rates. One row per calendar day; daily federal-funds series generally populate calendar-day rows, while market-rate, volume, and commercial-paper series are generally published on business days and may be null on weekends or holidays.',
      operationId: 'get_fed_v1_funding-conditions',
    },
  })
  .get('/fed/v1/inflation', ({ query }) => { throw new Error('Not implemented') }, {
    query: FedModel.get_fed_v1_inflationQuery,
    response: {
      200: FedModel.get_fed_v1_inflationResponse200,
      400: FedModel.get_fed_v1_inflationResponse400,
    },
    detail: {
      tags: ['fed'],
      description:
        'A table tracking inflation and price indices, including Consumer Price Index (CPI) and Personal Consumption Expenditures (PCE) metrics over time.',
      operationId: 'get_fed_v1_inflation',
    },
  })
  .get('/fed/v1/inflation-expectations', ({ query }) => { throw new Error('Not implemented') }, {
    query: FedModel.getFedV1InflationExpectationsQuery,
    response: {
      200: FedModel.getFedV1InflationExpectationsResponse200,
      400: FedModel.getFedV1InflationExpectationsResponse400,
    },
    detail: {
      tags: ['fed'],
      description:
        'A table tracking inflation expectations from both market-based and economic model perspectives across different time horizons.',
      operationId: 'get_fed_v1_inflation-expectations',
    },
  })
  .get('/fed/v1/labor-market', ({ query }) => { throw new Error('Not implemented') }, {
    query: FedModel.getFedV1LaborMarketQuery,
    response: {
      200: FedModel.getFedV1LaborMarketResponse200,
      400: FedModel.getFedV1LaborMarketResponse400,
    },
    detail: {
      tags: ['fed'],
      description:
        'Labor market indicators from the Federal Reserve, including unemployment rate, labor force participation, average hourly earnings, and job openings data.',
      operationId: 'get_fed_v1_labor-market',
    },
  })
  .get('/fed/v1/treasury-yields', ({ query }) => { throw new Error('Not implemented') }, {
    query: FedModel.getFedV1TreasuryYieldsQuery,
    response: {
      200: FedModel.getFedV1TreasuryYieldsResponse200,
      400: FedModel.getFedV1TreasuryYieldsResponse400,
    },
    detail: {
      tags: ['fed'],
      description:
        'A record of U.S. Treasury bond yields across various maturity periods, tracking historical interest rates from short-term to long-term government securities.',
      operationId: 'get_fed_v1_treasury-yields',
    },
  })
