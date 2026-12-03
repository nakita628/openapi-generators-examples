import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const productHandler = new Hono()
  .get('/product', (c) => { throw new Error('Not implemented') })
  .post(
    '/product',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
            }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product description.' }),
          ),
          licenseeAutoCreate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', non-existing Licensees will be created at first validation attempt.",
              }),
          ),
          licensingInfo: Schema.optionalKey(
            Schema.String.annotate({ description: 'Licensing information.' }),
          ),
          name: Schema.String.annotate({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          }),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
            }),
          ),
          vatMode: Schema.optionalKey(
            Schema.Literals(['GROSS', 'NET']).annotate({
              description: 'Vat mode for Product. Supported types: GROSS, NET',
            }),
          ),
          version: Schema.String.annotate({
            description: 'Product version. Convenience parameter, additional to the Product name.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/:productNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product/:productNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
              }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product description.' }),
          ),
          licenseeAutoCreate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', non-existing Licensees will be created at first validation attempt.",
              }),
          ),
          licensingInfo: Schema.optionalKey(
            Schema.String.annotate({ description: 'Licensing information.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Product name. Together with the version identifies the Product for the end customer.',
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'New Product number (update)' }),
          ),
          vatMode: Schema.optionalKey(
            Schema.Literals(['GROSS', 'NET']).annotate({
              description: 'Vat mode for Product. Supported types: GROSS, NET',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Product version. Convenience parameter, additional to the Product name.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/product/:productNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCascade: Schema.optionalKey(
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
