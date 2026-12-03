import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BroadcastTxRequestSchema,
  BurnTokenRequestSchema,
  IssueTokenRequestSchema,
  SendTokenRequestSchema,
} from '../components'

export const ntp1Handler = new Hono()
  .get(
    '/ntp1/addressinfo/:address',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/broadcast',
    sValidator('json', Schema.toStandardSchemaV1(BroadcastTxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/burntoken',
    sValidator('json', Schema.toStandardSchemaV1(BurnTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/issue',
    sValidator('json', Schema.toStandardSchemaV1(IssueTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ntp1/sendtoken',
    sValidator('json', Schema.toStandardSchemaV1(SendTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/stakeholders/:tokenid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenid/:tokensymbol',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ntp1/tokenmetadata/:tokenid',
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
    '/ntp1/tokenmetadata/:tokenid/:utxo',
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
    '/ntp1/transactioninfo/:txid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
