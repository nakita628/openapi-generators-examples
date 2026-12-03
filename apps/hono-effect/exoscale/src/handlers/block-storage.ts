import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { BlockStorageSnapshotRefSchema, InstanceRefSchema, LabelsSchema } from '../components'

export const blockStorageHandler = new Hono()
  .put(
    '/block-storage/:id:attach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: InstanceRefSchema.annotate({
            description:
              'Instance to attach to, this can only be done if the volume is not currently attached',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block-storage/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Volume name' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/block-storage/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/block-storage/:id:create-snapshot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Snapshot name' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id:resize-volume',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanBigInt(0n),
            )
            .annotate({ description: 'Volume size in GiB' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage/:id:detach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block-storage',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'instance-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/block-storage',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Volume name' }),
          ),
          size: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
              }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          'block-storage-snapshot': Schema.optionalKey(
            BlockStorageSnapshotRefSchema.annotate({ description: 'Block storage snapshot' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
