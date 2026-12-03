import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CSISnapshotCreateRequestSchema, CSIVolumeRegisterRequestSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          next_token: Schema.optionalKey(Schema.String),
          node_id: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          'x-nomad-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CSIVolumeRegisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/external',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          next_token: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          'x-nomad-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          next_token: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          'x-nomad-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CSISnapshotCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/snapshot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
          snapshot_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
