import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const txsHandler = new Hono()
  .get(
    '/txs/:hash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/utxos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/stakes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/delegations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/withdrawals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/mirs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/pool_updates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/pool_retires',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/metadata',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/metadata/cbor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/redeemers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/required_signers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/cbor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
