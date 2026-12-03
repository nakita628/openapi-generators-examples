import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExudeBeanSchema, ExudeResponseBeanSchema } from '../components'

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

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    describeRoute({
      operationId: 'filterStoppings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExudeResponseBeanSchema)) },
          },
          description: 'Exude response',
        },
      },
      summary: 'Filter the stopping words from the provided input data or links',
      tags: ['exude'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String() }))),
    validator('form', toStandardSchemaV1(ExudeBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    describeRoute({
      operationId: 'filterFileDataStoppings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExudeResponseBeanSchema)) },
          },
          description: 'model response',
        },
      },
      summary: 'Filter the stopping words from the provided input file',
      tags: ['exude'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
