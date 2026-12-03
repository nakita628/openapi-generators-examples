import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ResourceCreateRequestSchema,
  PoolMemberPutRequestSchema,
  ResourceUpdateRequestSchema,
  PoolMemberPatchRequestSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          ip_stack: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources',
    sValidator('json', Schema.toStandardSchemaV1(ResourceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ResourceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ResourceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:resource_id/pool_members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resources/:resource_id/pool_members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PoolMemberPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:resource_id/pool_members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PoolMemberPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
