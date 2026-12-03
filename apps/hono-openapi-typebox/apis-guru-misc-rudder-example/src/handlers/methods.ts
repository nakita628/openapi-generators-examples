import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MethodsSchema } from '../components'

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

export const methodsHandler = new Hono()
  .get(
    '/methods',
    describeRoute({
      description: 'Get all generic methods metadata',
      operationId: 'methods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ methods: MethodsSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Methods information',
        },
      },
      summary: 'List methods',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/methods/reload',
    describeRoute({
      description: 'Reload methods metadata from file system',
      operationId: 'reloadMethods',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listTechniques', { description: 'The id of the action' }),
                    data: Type.Object({ methods: MethodsSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Methods information',
        },
      },
      summary: 'Reload methods',
      tags: ['Techniques'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
