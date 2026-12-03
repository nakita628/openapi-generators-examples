import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    tbValidator(
      'param',
      Type.Object({
        xpub: Type.String(),
        role: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate',
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '5',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'content-type': Type.Literal('application/cbor') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate/utxos',
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '5',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'content-type': Type.Literal('application/json') })),
    tbValidator(
      'json',
      Type.Object({
        cbor: Type.String({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
        additionalUtxoSet: Type.Optional(
          Type.Array(
            Type.Array(
              Type.Union([
                Type.Object(
                  {
                    txId: Type.Optional(
                      Type.String({ description: 'Transaction hash for the input' }),
                    ),
                    index: Type.Optional(
                      Type.Number({ description: 'Index of the output within the transaction' }),
                    ),
                  },
                  { description: 'TxIn' },
                ),
                Type.Object(
                  {
                    address: Type.String({ description: 'Output address' }),
                    value: Type.Object({
                      coins: Type.Number({ description: 'Lovelace amount' }),
                      assets: Type.Optional(
                        Type.Record(Type.String(), Type.Number(), { description: 'Assets amount' }),
                      ),
                    }),
                    datum_hash: Type.Optional(Type.String()),
                    datum: Type.Optional(Type.Any()),
                    script: Type.Optional(Type.Any()),
                  },
                  { description: 'TxOut' },
                ),
              ]),
              { minItems: 2, maxItems: 2 },
            ),
            {
              description:
                'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
