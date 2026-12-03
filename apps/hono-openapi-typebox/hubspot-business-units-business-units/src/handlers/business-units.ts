import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CollectionResponsePublicBusinessUnitNoPagingSchema, ErrorResponse } from '../components'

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

export const businessUnitsHandler = new Hono().get(
  '/business-units/public/2026-09/business-units/user/:userId',
  describeRoute({
    tags: ['Basic'],
    summary: 'Retrieve brands by associated user',
    description: 'Retrieve the brands that a specific user can access.',
    operationId: 'get-/business-units/public/2026-09/business-units/user/{userId}_getByUserID',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(CollectionResponsePublicBusinessUnitNoPagingSchema),
            ),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['business_units_view.read'] }],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ userId: Type.String({ examples: [null] }) })),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        name: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        properties: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
