import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api/status', (c) => { throw new Error('Not implemented') })
  .get('/api/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/block-index/:height',
    sValidator(
      'param',
      z.object({
        height: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/block/:blockId',
    sValidator('param', z.object({ blockId: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/rawblock/:blockId',
    sValidator('param', z.object({ blockId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/block-filters/',
    sValidator(
      'query',
      z.object({
        scriptType: z.string(),
        lastN: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tx/:txid',
    sValidator('param', z.object({ txid: z.string() })),
    sValidator('query', z.object({ spending: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/tx-specific/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/rawtx/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/sendtx/:hex',
    sValidator('param', z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/sendtx/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/address/:address',
    sValidator('param', z.object({ address: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        details: z
          .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
          .default('txids')
          .exactOptional(),
        filter: z
          .union([
            z.enum(['inputs', 'outputs']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ])
          .exactOptional(),
        contract: z.string().exactOptional(),
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['erc4626'] })),
          )
          .exactOptional(),
        secondary: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        confirmedNonce: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/xpub/:xpub',
    sValidator('param', z.object({ xpub: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        details: z
          .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
          .default('txids')
          .exactOptional(),
        tokens: z.enum(['nonzero', 'used', 'derived']).default('nonzero').exactOptional(),
        filter: z
          .union([
            z.enum(['inputs', 'outputs']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ])
          .exactOptional(),
        contract: z.string().exactOptional(),
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['erc4626'] })),
          )
          .exactOptional(),
        secondary: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        gap: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/utxo/:descriptor',
    sValidator('param', z.object({ descriptor: z.string() })),
    sValidator(
      'query',
      z.object({
        confirmed: z.stringbool().exactOptional(),
        gap: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/balancehistory/:descriptor',
    sValidator('param', z.object({ descriptor: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fiatcurrency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        gap: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contract/:contract',
    sValidator('param', z.object({ contract: z.string() })),
    sValidator(
      'query',
      z.object({
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['erc4626'] })),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/estimatefee/:blocks',
    sValidator(
      'param',
      z.object({
        blocks: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    sValidator('query', z.object({ conservative: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/feestats/:blockId',
    sValidator('param', z.object({ blockId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickers/',
    sValidator(
      'query',
      z.object({
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        block: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/multi-tickers/',
    sValidator(
      'query',
      z.object({
        timestamp: z
          .string()
          .regex(/^[0-9]+(,[0-9]+)*$/)
          .meta({ examples: ['1710000000,1720000000'] }),
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tickers-list/',
    sValidator(
      'query',
      z.object({ timestamp: z.coerce.bigint().pipe(z.int64()), token: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/block-index/:height',
    sValidator(
      'param',
      z.object({
        height: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/tx/:txid', sValidator('param', z.object({ txid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/address/:address',
    sValidator('param', z.object({ address: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/utxo/:address', sValidator('param', z.object({ address: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/block/:blockId', sValidator('param', z.object({ blockId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/estimatefee/:blocks',
    sValidator(
      'param',
      z.object({
        blocks: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sendtx/:hex',
    sValidator('param', z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/sendtx/', (c) => { throw new Error('Not implemented') })
