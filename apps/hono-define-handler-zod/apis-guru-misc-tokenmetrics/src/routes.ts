import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getV1CorrelationHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1IndicesHandler = defineHandler({
  query: z.object({
    exchanges: z
      .string()
      .meta({ examples: ['binance'] })
      .exactOptional(),
    timeHorizon: z
      .string()
      .meta({ examples: ['daily'] })
      .exactOptional(),
    lowCap: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1InvestorGradesHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1MarketIndicatorHandler = defineHandler({
  query: z.object({
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1PriceHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
    page: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
})

export const getV1PricePredictionHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['2023-02-01'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1QuantmetricsTier1Handler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['2023-02-01'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1QuantmetricsTier2Handler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['2023-02-01'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1ResistanceSupportHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1ScenarioAnalysisHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1SentimentsHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1TokensHandler = defineHandler({
  query: z.object({
    token_ids: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    token_names: z
      .string()
      .meta({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] })
      .exactOptional(),
    token_symbols: z
      .string()
      .meta({ examples: ['bds, bds, btc'] })
      .exactOptional(),
  }),
})

export const getV1TraderGradesHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: ['2023-01-10'] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: ['2023-01-11'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})

export const getV1TradingIndicatorHandler = defineHandler({
  query: z.object({
    tokens: z
      .string()
      .meta({ examples: ['3375, 3306'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1000'] })
      .exactOptional(),
  }),
})
