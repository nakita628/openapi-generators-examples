import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserValidationSchema } from '../components'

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

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserValidationSchema)) },
          },
          description: 'Validation info about the requested user',
        },
      },
      tags: ['util'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserValidationSchema)) },
          },
          description: 'Validation info about the requested user',
        },
      },
      tags: ['util'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
