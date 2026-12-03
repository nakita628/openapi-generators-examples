import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const utilsHandler = new Hono()
  .get(
    '/utils/addresses/xpub/:xpub/:role/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          xpub: Schema.String,
          role: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'content-type': Schema.Literal('application/cbor') }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/utils/txs/evaluate/utxos',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'content-type': Schema.Literal('application/json') }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cbor: Schema.String.annotate({
            description: 'Transaction CBOR (encoded using base64 or base16).',
          }),
          additionalUtxoSet: Schema.optionalKey(
            Schema.Array(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    txId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Transaction hash for the input' }),
                    ),
                    index: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Index of the output within the transaction',
                      }),
                    ),
                  }).annotate({ description: 'TxIn' }),
                  Schema.Struct({
                    address: Schema.String.annotate({ description: 'Output address' }),
                    value: Schema.Struct({
                      coins: Schema.Number.annotate({ description: 'Lovelace amount' }),
                      assets: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.Number).annotate({
                          description: 'Assets amount',
                        }),
                      ),
                    }),
                    datum_hash: Schema.optionalKey(Schema.String),
                    datum: Schema.optionalKey(Schema.Unknown),
                    script: Schema.optionalKey(Schema.Unknown),
                  }).annotate({ description: 'TxOut' }),
                ]),
              ).check(Schema.isBetweenLength(2, 2)),
            ).annotate({
              description:
                'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
