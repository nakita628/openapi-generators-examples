import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResourceSchema } from '../components'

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

export const resourcesHandler = new Hono()
  .get(
    '/resources/:name',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResourceSchema)) } },
          description: 'Retrieve the resource having this name',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetResource',
      summary: 'Get Resource',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/service/:serviceId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ResourceSchema))),
            },
          },
          description: 'List the resources attached to a Service or API',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetResourcesByService',
      summary: 'Get Resources by Service',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
