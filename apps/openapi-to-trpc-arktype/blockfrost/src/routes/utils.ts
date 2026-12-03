import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UtilsAddressesXpubSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsAddressesXpubXpubRoleIndex: t.procedure
    .input(type({ xpub: 'string', role: 'number.integer', index: 'number.integer' }))
    .output(UtilsAddressesXpubSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluate: t.procedure
    .input(type({ 'version?': 'number' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluateUtxos: t.procedure
    .input(
      type({
        'version?': 'number',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
