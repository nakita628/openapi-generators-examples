import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APISchema } from '../components'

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

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is no serviceName.',
      operationId: 'getAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APISchema)) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API',
      tags: ['APIs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
          api: Type.String({ minLength: 1, maxLength: 255, examples: ['2.1.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is a serviceName.',
      operationId: 'getServiceAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APISchema)) } },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API with a serviceName.',
      tags: ['APIs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
          service: Type.String({ minLength: 1, maxLength: 255, examples: ['graph'] }),
          api: Type.String({ minLength: 1, maxLength: 255, examples: ['2.1.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
