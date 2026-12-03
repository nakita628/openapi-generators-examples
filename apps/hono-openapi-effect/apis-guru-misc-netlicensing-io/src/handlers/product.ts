import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { NetlicensingSchema } from '../components'

export const productHandler = new Hono()
  .get(
    '/product',
    describeRoute({
      description: 'Return a list of all configured Products for the current Vendor',
      operationId: 'listProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema))),
            },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Products',
      tags: ['Product'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product',
    describeRoute({
      description: 'Creates a new Product',
      operationId: 'createProduct',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '402': { description: 'Quota exceeded' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create Product',
      tags: ['Product'],
    }),
    validator(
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
    describeRoute({
      description: "Return a Product by 'productNumber'",
      operationId: 'productNumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get Product',
      tags: ['Product'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product/:productNumber',
    describeRoute({
      description: 'Sets the provided properties to a Product. Return an updated Product',
      operationId: 'updateProduct',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '402': { description: 'Quota exceeded' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update Product',
      tags: ['Product'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String }))),
    validator(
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
    describeRoute({
      description: "Delete a Product by 'number'",
      operationId: 'deleteProduct',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Delete Product',
      tags: ['Product'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ productNumber: Schema.String }))),
    validator(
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
