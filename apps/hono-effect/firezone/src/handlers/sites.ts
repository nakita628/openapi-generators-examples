import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  GatewayCreateRequestSchema,
  GatewayUpdateRequestSchema,
  SiteUpdateRequestSchema,
  SiteCreateRequestSchema,
} from '../components'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:site_id/gateways/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GatewayUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GatewayUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sites', sValidator('json', Schema.toStandardSchemaV1(SiteCreateRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/sites/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SiteUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SiteUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:site_id/gateways',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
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
          ipv4: Schema.optionalKey(Schema.String),
          ipv6: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GatewayCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, gateway_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, gateway_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
