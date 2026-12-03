import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NetlicensingSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          active: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          description: Type.Optional(Type.String({ description: 'Product description.' })),
          licenseeAutoCreate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          licensingInfo: Type.Optional(Type.String({ description: 'Licensing information.' })),
          name: Type.String({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          }),
          number: Type.Optional(
            Type.String({
              description:
                'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
            }),
          ),
          vatMode: Type.Optional(
            Type.Union([Type.Literal('GROSS'), Type.Literal('NET')], {
              description: 'Vat mode for Product. Supported types: GROSS, NET',
            }),
          ),
          version: Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ productNumber: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ productNumber: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          description: Type.Optional(Type.String({ description: 'Product description.' })),
          licenseeAutoCreate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          licensingInfo: Type.Optional(Type.String({ description: 'Licensing information.' })),
          name: Type.Optional(
            Type.String({
              description:
                'Product name. Together with the version identifies the Product for the end customer.',
            }),
          ),
          number: Type.Optional(Type.String({ description: 'New Product number (update)' })),
          vatMode: Type.Optional(
            Type.Union([Type.Literal('GROSS'), Type.Literal('NET')], {
              description: 'Vat mode for Product. Supported types: GROSS, NET',
            }),
          ),
          version: Type.Optional(
            Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ productNumber: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          forceCascade: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
