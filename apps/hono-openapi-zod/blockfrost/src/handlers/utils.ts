import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UtilsAddressesXpubSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _425Response,
  _429Response,
  _500Response,
} from '../components'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    describeRoute({
      tags: ['Cardano » Utilities'],
      summary: 'Derive an address',
      description: 'Derive Shelley address from an xpub',
      responses: {
        '200': {
          description: 'Return derivated Shelley address',
          content: { 'application/json': { schema: resolver(UtilsAddressesXpubSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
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
    describeRoute({
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation',
      description:
        'Submit an already serialized transaction to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description:
            '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/http-api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '425': _425Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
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
    validator('header', z.object({ 'content-type': z.literal('application/cbor') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate/utxos',
    describeRoute({
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation (additional UTXO set)',
      description:
        'Submit a JSON payload with transaction CBOR and additional UTXO set to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description:
            '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '425': _425Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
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
    validator('header', z.object({ 'content-type': z.literal('application/json') })),
    validator(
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
