import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const statusHandler = new Hono()
  .get(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ codes: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ codes: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ codes: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ codes: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ codes: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/status/:codes',
    describeRoute({
      responses: {
        '100': { description: 'Informational responses' },
        '200': { description: 'Success' },
        '300': { description: 'Redirection' },
        '400': { description: 'Client Errors' },
        '500': { description: 'Server Errors' },
      },
      summary: 'Return status code or random status code if more than one are given',
      tags: ['Status codes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ codes: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
