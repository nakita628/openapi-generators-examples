import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const productsHandler = new Hono()
  .get(
    '/products',
    describeRoute({
      description: '',
      operationId: 'List all products',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      product: {
                        description: 'Transport de personne à la demande (VTC / DREAL / Taxi)',
                        id: 1,
                        name: 'Transport à la demande',
                        product_type: 'transport_person',
                      },
                    },
                    {
                      product: {
                        description: 'Transport de colis',
                        id: 2,
                        name: 'Transport de colis',
                        product_type: 'package_delivery',
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all products',
      tags: ['Products'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:id',
    describeRoute({
      description: '',
      operationId: 'Get a Product',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    product: {
                      description: 'Transport de personne à la demande (VTC / DREAL / Taxi)',
                      id: 1,
                      name: 'Transport à la demande',
                      product_type: 'transport_person',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
