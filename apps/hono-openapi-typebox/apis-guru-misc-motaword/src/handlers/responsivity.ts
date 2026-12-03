import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ResponsivityListSchema } from '../components'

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

export const responsivityHandler = new Hono().get(
  '/responsivity',
  describeRoute({
    description:
      'View your statistical analysis of responsiveness to our translation projects, invitations, notifications and such.',
    operationId: 'getResponsivity',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResponsivityListSchema)) },
        },
        description: 'Vendor responsivity stats',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'VendorNotFound - this is not a vendor user account',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'UserNotFound',
      },
    },
    summary: 'View your vendor responsiveness',
    tags: ['User'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        period: Type.Optional(
          Type.Union([Type.Literal('monthly'), Type.Literal('weekly')], { default: 'monthly' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
