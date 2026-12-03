import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getV1CorrelationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1IndicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exchanges: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['binance'] })),
      timeHorizon: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['daily'] })),
      lowCap: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1InvestorGradesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1MarketIndicatorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1PriceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
})

export const getV1PricePredictionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1QuantmetricsTier1Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1QuantmetricsTier2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1ResistanceSupportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1ScenarioAnalysisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1SentimentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1TokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token_ids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      token_names: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'],
        }),
      ),
      token_symbols: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['bds, bds, btc'] }),
      ),
    }),
  ),
})

export const getV1TraderGradesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})

export const getV1TradingIndicatorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokens: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
    }),
  ),
})
