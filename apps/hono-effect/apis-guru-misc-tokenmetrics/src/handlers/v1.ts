import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchanges: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['binance'] }),
          ),
          timeHorizon: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['daily'] }),
          ),
          lowCap: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/investor-grades',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/market-indicator',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price-prediction',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-1',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resistance-support',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/scenario-analysis',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sentiments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_ids: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trader-grades',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading-indicator',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
