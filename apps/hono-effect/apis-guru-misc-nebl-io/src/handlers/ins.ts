import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SendTxRequestSchema } from '../components'

export const insHandler = new Hono()
  .get(
    '/ins/addr/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/balance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalReceived',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/totalSent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/unconfirmedBalance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/addr/:address/utxo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/block-index/:blockindex',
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
    '/ins/block/:blockhash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/rawtx/:txid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ins/sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/ins/tx/send',
    sValidator('json', Schema.toStandardSchemaV1(SendTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/tx/:txid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ins/txs',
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
