import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EeBtEligibilitySchema } from '../components'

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

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  describeRoute({
    description: 'Check whether or not a user is eligible for switching to Bt or EE offers.',
    operationId: 'checkEeBtEligibility',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EeBtEligibilitySchema)) },
        },
        description: 'Success, returns eligibility data.',
      },
      '406': { description: 'Customer does not exist.' },
    },
    security: [{ accountAuth: ['Catalog'] }],
    tags: ['ee', 'bt'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
