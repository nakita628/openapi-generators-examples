import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { RigCapacityChangeSchema } from '../components'

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RigCapacityChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterID: Schema.String.check(Schema.isUUID()),
          instanceID: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          decrementDesired: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()), rigID: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
