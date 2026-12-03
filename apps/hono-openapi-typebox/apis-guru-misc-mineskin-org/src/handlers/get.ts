import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PartialSkinInfoSchema, SkinInfoSchema, DelayInfoResponse } from '../components'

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

export const getHandler = new Hono()
  .get(
    '/get/delay',
    describeRoute({
      responses: { '200': DelayInfoResponse },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['get'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/id/:id',
    describeRoute({
      description: 'Deprecated. Use /get/uuid instead.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkinInfoSchema)) } },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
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
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    filter: Type.Optional(Type.String()),
                    page: Type.Object({
                      amount: Type.Optional(Type.Integer()),
                      index: Type.Optional(Type.Integer()),
                      total: Type.Optional(Type.Integer()),
                    }),
                    skins: Type.Array(PartialSkinInfoSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Skin Info List',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          page: Codec(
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
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SkinInfoSchema)) } },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
