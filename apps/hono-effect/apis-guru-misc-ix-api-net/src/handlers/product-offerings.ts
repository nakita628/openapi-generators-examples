import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc']),
          ),
          name: Schema.optionalKey(Schema.String),
          handover_metro_area: Schema.optionalKey(Schema.String),
          handover_metro_area_network: Schema.optionalKey(Schema.String),
          service_metro_area: Schema.optionalKey(Schema.String),
          service_metro_area_network: Schema.optionalKey(Schema.String),
          service_provider: Schema.optionalKey(Schema.String),
          downgrade_allowed: Schema.optionalKey(Schema.Literals(['true', 'true'])),
          upgrade_allowed: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          bandwidth: Schema.optionalKey(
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
          physical_port_speed: Schema.optionalKey(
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
          service_provider_region: Schema.optionalKey(Schema.String),
          service_provider_pop: Schema.optionalKey(Schema.String),
          delivery_method: Schema.optionalKey(Schema.Literals(['dedicated', 'shared'])),
          cloud_key: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
