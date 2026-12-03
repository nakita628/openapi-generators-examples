import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SpotSetSchema,
  SpotSetCreateSchema,
  SpotSetUpdateSchema,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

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

export const spotsetsHandler = new Hono()
  .get(
    '/spotsets',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SpotSetSchema)) } },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotsets',
      tags: ['spotsets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spotsets',
    describeRoute({
      responses: { '201': OkPostResponse },
      summary: 'Create spotset',
      tags: ['spotsets'],
    }),
    validator('json', toStandardSchemaV1(SpotSetCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spotsets/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SpotSetSchema)) } },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotset',
      tags: ['spotsets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spotsets/:id',
    describeRoute({
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spotset',
      tags: ['spotsets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SpotSetUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
