import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CardSchema, SetSchema, SetResumeSchema } from '../components'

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

export const setsHandler = new Hono()
  .get(
    '/sets',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SetResumeSchema))),
            },
          },
          description: 'Successful request',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/:set',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SetSchema)) } },
          description: 'Success',
        },
        '404': { description: "The Set doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ set: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/:set/:cardLocalId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardSchema)) } },
          description: 'Success',
        },
        '404': { description: 'the Set or cardLocalId are incorrect' },
      },
      tags: ['cards'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ set: Type.String(), cardLocalId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
