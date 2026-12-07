import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { IdentityTypeSchema, TransactionIdSchema, StringSchema } from '../components'

export const nodeHandler = new Hono()
  .get('/node/api', (c) => { throw new Error('Not implemented') })
  .get('/node/attestations', (c) => { throw new Error('Not implemented') })
  .get('/node/attestations/self', (c) => { throw new Error('Not implemented') })
  .get('/node/backup', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/commit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_history: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          view_history_since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(18446744073709552000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/config', (c) => { throw new Error('Not implemented') })
  .get('/node/consensus', (c) => { throw new Error('Not implemented') })
  .get('/node/historical_cache', (c) => { throw new Error('Not implemented') })
  .get('/node/index/strategies', (c) => { throw new Error('Not implemented') })
  .get('/node/js_metrics', (c) => { throw new Error('Not implemented') })
  .get('/node/jwt_keys/refresh/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/ledger_chunk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          include_committed_prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          include_committed_prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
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
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/committed_prefix/:chunk_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/ledger_chunk/:chunk_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/ledger_chunk/:chunk_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ chunk_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/metrics', (c) => { throw new Error('Not implemented') })
  .get('/node/network', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.optionalKey(StringSchema),
          port: Schema.optionalKey(StringSchema),
          status: Schema.optionalKey(StringSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/network/nodes/primary', (c) => { throw new Error('Not implemented') })
  .get('/node/network/nodes/self', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/network/nodes/:node_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/node/network/nodes/:node_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/network/removable_nodes', (c) => { throw new Error('Not implemented') })
  .get('/node/primary', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/node/primary', (c) => { throw new Error('Not implemented') })
  .get('/node/quotes', (c) => { throw new Error('Not implemented') })
  .get('/node/quotes/self', (c) => { throw new Error('Not implemented') })
  .get('/node/ready/app', (c) => { throw new Error('Not implemented') })
  .get('/node/ready/gov', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/receipt',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/receipt/cose',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: TransactionIdSchema,
          identity_type: Schema.optionalKey(IdentityTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/self_signed_certificate', (c) => { throw new Error('Not implemented') })
  .get('/node/service/configuration', (c) => { throw new Error('Not implemented') })
  .get('/node/service/previous_identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(18446744073709552000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(18446744073709552000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/node/snapshot/:snapshot_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/node/snapshot/:snapshot_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/node/snapshot:create', (c) => { throw new Error('Not implemented') })
  .get('/node/state', (c) => { throw new Error('Not implemented') })
  .get(
    '/node/tx',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/node/version', (c) => { throw new Error('Not implemented') })
