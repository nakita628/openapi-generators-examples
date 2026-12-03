import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    sValidator(
      'param',
      v.object({
        xpub: v.string(),
        role: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate',
    sValidator(
      'query',
      v.object({
        version: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'content-type': v.literal('application/cbor') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate/utxos',
    sValidator(
      'query',
      v.object({
        version: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'content-type': v.literal('application/json') })),
    sValidator(
      'json',
      v.object({
        cbor: v.pipe(
          v.string(),
          v.description('Transaction CBOR (encoded using base64 or base16).'),
        ),
        additionalUtxoSet: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.array(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          txId: v.pipe(v.string(), v.description('Transaction hash for the input')),
                          index: v.pipe(
                            v.number(),
                            v.description('Index of the output within the transaction'),
                          ),
                        }),
                      ),
                      v.description('TxIn'),
                    ),
                    v.pipe(
                      v.object({
                        address: v.pipe(v.string(), v.description('Output address')),
                        value: v.object({
                          coins: v.pipe(v.number(), v.description('Lovelace amount')),
                          assets: v.optional(
                            v.pipe(
                              v.record(v.string(), v.number()),
                              v.description('Assets amount'),
                            ),
                          ),
                        }),
                        datum_hash: v.optional(v.string()),
                        datum: v.optional(v.any()),
                        script: v.optional(v.any()),
                      }),
                      v.description('TxOut'),
                    ),
                  ]),
                ),
                v.length(2),
              ),
            ),
            v.description(
              'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
