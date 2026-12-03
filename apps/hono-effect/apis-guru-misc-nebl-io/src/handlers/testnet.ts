import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
  SendTxRequestSchema,
} from '../components'

export const testnetHandler = new Hono()
  .get(
    '/testnet/faucet',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String,
          amount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/balance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalReceived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/totalSent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/unconfirmedBalance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/addr/:address/utxo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block-index/:blockindex',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockindex: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/block/:blockhash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/rawtx/:txid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/testnet/ins/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/testnet/ins/tx/send',
    sValidator('json', Schema.toStandardSchemaV1(SendTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/tx/:txid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ins/txs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(Schema.String),
          block: Schema.optionalKey(Schema.String),
          pageNum: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/addressinfo/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/broadcast',
    sValidator('json', Schema.toStandardSchemaV1(BroadcastTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/burntoken',
    sValidator('json', Schema.toStandardSchemaV1(BurnTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/issue',
    sValidator('json', Schema.toStandardSchemaV1(IssueTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/testnet/ntp1/sendtoken',
    sValidator('json', Schema.toStandardSchemaV1(SendTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/stakeholders/:tokenid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenid/:tokensymbol',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbosity: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/tokenmetadata/:tokenid/:utxo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String, utxo: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbosity: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/testnet/ntp1/transactioninfo/:txid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
