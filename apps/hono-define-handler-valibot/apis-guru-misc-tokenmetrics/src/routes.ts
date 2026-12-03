import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getV1CorrelationHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1IndicesHandler = defineHandler({
  query: v.partial(
    v.object({
      exchanges: v.pipe(v.string(), v.metadata({ examples: ['binance'] })),
      timeHorizon: v.pipe(v.string(), v.metadata({ examples: ['daily'] })),
      lowCap: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1InvestorGradesHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1MarketIndicatorHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1PriceHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
      page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
})

export const getV1PricePredictionHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1QuantmetricsTier1Handler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1QuantmetricsTier2Handler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1ResistanceSupportHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1ScenarioAnalysisHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1SentimentsHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1TokensHandler = defineHandler({
  query: v.partial(
    v.object({
      token_ids: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      token_names: v.pipe(
        v.string(),
        v.metadata({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
      ),
      token_symbols: v.pipe(v.string(), v.metadata({ examples: ['bds, bds, btc'] })),
    }),
  ),
})

export const getV1TraderGradesHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})

export const getV1TradingIndicatorHandler = defineHandler({
  query: v.partial(
    v.object({
      tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    }),
  ),
})
