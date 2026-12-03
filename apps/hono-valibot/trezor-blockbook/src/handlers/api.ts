import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api/status', (c) => { throw new Error('Not implemented') })
  .get('/api/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/block-index/:height',
    sValidator(
      'param',
      v.object({
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/block/:blockId',
    sValidator('param', v.object({ blockId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/rawblock/:blockId',
    sValidator('param', v.object({ blockId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/block-filters/',
    sValidator(
      'query',
      v.object({
        scriptType: v.string(),
        lastN: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tx/:txid',
    sValidator('param', v.object({ txid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          spending: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tx-specific/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/rawtx/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/sendtx/:hex',
    sValidator('param', v.object({ hex: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/sendtx/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/address/:address',
    sValidator('param', v.object({ address: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        details: v.optional(
          v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
          'txids',
        ),
        filter: v.optional(
          v.union([
            v.picklist(['inputs', 'outputs']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ]),
        ),
        contract: v.optional(v.string()),
        protocols: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] }))),
          ),
        ),
        secondary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        confirmedNonce: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/xpub/:xpub',
    sValidator('param', v.object({ xpub: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        details: v.optional(
          v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
          'txids',
        ),
        tokens: v.optional(v.picklist(['nonzero', 'used', 'derived']), 'nonzero'),
        filter: v.optional(
          v.union([
            v.picklist(['inputs', 'outputs']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ]),
        ),
        contract: v.optional(v.string()),
        protocols: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] }))),
          ),
        ),
        secondary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        gap: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(10000),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/utxo/:descriptor',
    sValidator('param', v.object({ descriptor: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          confirmed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          gap: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(10000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/balancehistory/:descriptor',
    sValidator('param', v.object({ descriptor: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          to: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          fiatcurrency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          groupBy: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          gap: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(10000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contract/:contract',
    sValidator('param', v.object({ contract: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          protocols: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] }))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/estimatefee/:blocks',
    sValidator(
      'param',
      v.object({
        blocks: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        conservative: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/feestats/:blockId',
    sValidator('param', v.object({ blockId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickers/',
    sValidator(
      'query',
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
          timestamp: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          block: v.string(),
          token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/multi-tickers/',
    sValidator(
      'query',
      v.object({
        timestamp: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+(,[0-9]+)*$/)),
          v.metadata({ examples: ['1710000000,1720000000'] }),
        ),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickers-list/',
    sValidator(
      'query',
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/block-index/:height',
    sValidator(
      'param',
      v.object({
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/tx/:txid', sValidator('param', v.object({ txid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/address/:address',
    sValidator('param', v.object({ address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/utxo/:address', sValidator('param', v.object({ address: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/block/:blockId', sValidator('param', v.object({ blockId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/estimatefee/:blocks',
    sValidator(
      'param',
      v.object({
        blocks: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sendtx/:hex',
    sValidator('param', v.object({ hex: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/sendtx/', (c) => { throw new Error('Not implemented') })
