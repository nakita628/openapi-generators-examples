import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PostBucketRequestSchema,
  PatchBucketRequestSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  MeasurementSchemaCreateRequestSchema,
  MeasurementSchemaUpdateRequestSchema,
} from '../components'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          after: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostBucketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchBucketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/labels/:labelID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String, labelID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/members/:userID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, bucketID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/owners',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/owners',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/owners/:userID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, bucketID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/schema/measurements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MeasurementSchemaCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucketID: Schema.String, measurementID: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucketID: Schema.String, measurementID: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MeasurementSchemaUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
