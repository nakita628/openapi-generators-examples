import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { NetlicensingSchema } from '../components'

export const productmoduleHandler = new Hono()
  .get(
    '/productmodule',
    describeRoute({
      description: 'Return a list of all Product Modules for the current Vendor',
      operationId: 'listProductModules',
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
      summary: 'List Product Modules',
      tags: ['Product Module'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule',
    describeRoute({
      description: 'Creates a new Product Module',
      operationId: 'createProductModule',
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
      summary: 'Create Product Module',
      tags: ['Product Module'],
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
                "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
            }),
          licenseTemplate: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['TIMEVOLUME', 'FEATURE']).pipe(
                  Schema.withDecodingDefaultType(Effect.succeed('TIMEVOLUME')),
                ),
              ),
            ),
          ).annotate({
            description: "License Template. Mandatory for 'Try &amp; Buy' licensing model.",
          }),
          licensingModel: Schema.String.annotate({
            description:
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          }),
          maxCheckoutValidity: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
              }),
          ),
          name: Schema.String.annotate({
            description:
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
          }),
          nodeSecretMode: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['PREDEFINED', 'CLIENT']).pipe(
                  Schema.withDecodingDefaultType(Effect.succeed('PREDEFINED')),
                ),
              ),
            ),
          ).annotate({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." }),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
            }),
          ),
          productNumber: Schema.String.annotate({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          }),
          redThreshold: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
              }),
          ),
          yellowThreshold: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/productmodule/:productModuleNumber',
    describeRoute({
      description: "Return a Product Module by 'productModuleNumber'",
      operationId: 'getProductModule',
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
      summary: 'Get Product Module',
      tags: ['Product Module'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule/:productModuleNumber',
    describeRoute({
      description:
        'Sets the provided properties to a Product Module. Return an updated Product Module',
      operationId: 'updateProductModule',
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
      summary: 'Update Product Module',
      tags: ['Product Module'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })),
    ),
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
                  "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
              }),
          ),
          licenseTemplate: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['TIMEVOLUME', 'FEATURE']).pipe(
                  Schema.withDecodingDefaultType(Effect.succeed('TIMEVOLUME')),
                ),
              ),
            ),
          ).annotate({
            description: "License Template. Mandatory for 'Try &amp; Buy' licensing model.",
          }),
          licensingModel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
            }),
          ),
          maxCheckoutValidity: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Product Module name that is visible to the end customers in NetLicensing Shop.',
            }),
          ),
          nodeSecretMode: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['PREDEFINED', 'CLIENT']).pipe(
                  Schema.withDecodingDefaultType(Effect.succeed('PREDEFINED')),
                ),
              ),
            ),
          ).annotate({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." }),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'New Product Module number (update).' }),
          ),
          redThreshold: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
              }),
          ),
          yellowThreshold: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/productmodule/:productModuleNumber',
    describeRoute({
      description: "Delete a Product Module by 'number'",
      operationId: 'deleteProductModule',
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
      summary: 'Delete Product Module',
      tags: ['Product Module'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ productModuleNumber: Schema.String })),
    ),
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
