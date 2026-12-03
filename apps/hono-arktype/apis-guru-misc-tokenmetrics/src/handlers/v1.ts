import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    sValidator('query', type({ 'tokens?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indices',
    sValidator(
      'query',
      type({
        'exchanges?': 'string',
        'timeHorizon?': 'string',
        'lowCap?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/investor-grades',
    sValidator(
      'query',
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/market-indicator',
    sValidator('query', type({ 'startDate?': 'string', 'endDate?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price',
    sValidator(
      'query',
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
        'page?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price-prediction',
    sValidator('query', type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-1',
    sValidator('query', type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-2',
    sValidator('query', type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resistance-support',
    sValidator(
      'query',
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/scenario-analysis',
    sValidator('query', type({ 'tokens?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sentiments',
    sValidator(
      'query',
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      type({ 'token_ids?': 'string', 'token_names?': 'string', 'token_symbols?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trader-grades',
    sValidator(
      'query',
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading-indicator',
    sValidator('query', type({ 'tokens?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
