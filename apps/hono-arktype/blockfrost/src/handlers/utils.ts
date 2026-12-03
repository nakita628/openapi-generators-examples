import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    sValidator(
      'param',
      type({
        xpub: 'string',
        role: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate',
    sValidator(
      'query',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': "'application/cbor'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate/utxos',
    sValidator(
      'query',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        cbor: type('string').describe('Transaction CBOR (encoded using base64 or base16).'),
        'additionalUtxoSet?': type(
          type(
            type(
              type(
                type({
                  'txId?': type('string').describe('Transaction hash for the input'),
                  'index?': type('number').describe('Index of the output within the transaction'),
                }).describe('TxIn'),
              ).or(
                type({
                  address: type('string').describe('Output address'),
                  value: type({
                    coins: type('number').describe('Lovelace amount'),
                    'assets?': type({ '[string]': 'number' }).describe('Assets amount'),
                  }),
                  'datum_hash?': 'string',
                  'datum?': 'unknown',
                  'script?': 'unknown',
                }).describe('TxOut'),
              ),
            ).array(),
          ).and(type('unknown[] == 2')),
        )
          .array()
          .describe(
            'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
