import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const analyticsHandler = new Hono().get(
  '/analytics',
  describeRoute({
    operationId: 'Analytics',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  date: Type.Optional(Type.String()),
                  direct: Type.Optional(Type.Integer()),
                  economy: Type.Optional(Type.Integer()),
                  hlr: Type.Optional(Type.Integer()),
                  inbound: Type.Optional(Type.Integer()),
                  mnp: Type.Optional(Type.Integer()),
                  usage_eur: Type.Optional(Type.Number()),
                  voice: Type.Optional(Type.Integer()),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['analytics'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        subaccounts: Type.Optional(Type.String()),
        group_by: Type.Optional(
          Type.Union([
            Type.Literal('date'),
            Type.Literal('label'),
            Type.Literal('subaccount'),
            Type.Literal('country'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
