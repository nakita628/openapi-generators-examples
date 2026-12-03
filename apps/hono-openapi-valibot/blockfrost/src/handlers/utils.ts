import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    describeRoute({
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation',
      description:
        'Submit an already serialized transaction to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description:
            '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/http-api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
          content: { 'application/json': { schema: resolver(v.any()) } },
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
    validator('header', v.object({ 'content-type': v.literal('application/cbor') })),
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
          content: { 'application/json': { schema: resolver(v.any()) } },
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
    validator('header', v.object({ 'content-type': v.literal('application/json') })),
    validator(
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
