import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    sValidator(
      'param',
      z.object({
        xpub: z.string(),
        role: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate',
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'content-type': z.literal('application/cbor') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate/utxos',
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'content-type': z.literal('application/json') })),
    sValidator(
      'json',
      z.object({
        cbor: z
          .string()
          .meta({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
        additionalUtxoSet: z
          .array(
            z
              .array(
                z.union([
                  z
                    .object({
                      txId: z
                        .string()
                        .meta({ description: 'Transaction hash for the input' })
                        .exactOptional(),
                      index: z
                        .number()
                        .meta({ description: 'Index of the output within the transaction' })
                        .exactOptional(),
                    })
                    .meta({ description: 'TxIn' }),
                  z
                    .object({
                      address: z.string().meta({ description: 'Output address' }),
                      value: z.object({
                        coins: z.number().meta({ description: 'Lovelace amount' }),
                        assets: z
                          .record(z.string(), z.number())
                          .meta({ description: 'Assets amount' })
                          .exactOptional(),
                      }),
                      datum_hash: z.string().exactOptional(),
                      datum: z.any().exactOptional(),
                      script: z.any().exactOptional(),
                    })
                    .meta({ description: 'TxOut' }),
                ]),
              )
              .length(2),
          )
          .meta({
            description:
              'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
