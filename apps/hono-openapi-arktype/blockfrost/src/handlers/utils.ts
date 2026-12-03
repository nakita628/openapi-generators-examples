import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    describeRoute({
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation',
      description:
        'Submit an already serialized transaction to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      responses: {
        '200': {
          description:
            '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/http-api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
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
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'content-type': "'application/cbor'" })),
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
          content: { 'application/json': { schema: resolver(type('unknown')) } },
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
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'content-type': "'application/json'" })),
    validator(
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
