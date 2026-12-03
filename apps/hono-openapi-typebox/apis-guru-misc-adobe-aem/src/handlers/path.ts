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

export const pathHandler = new Hono()
  .post(
    '/:path/',
    describeRoute({
      operationId: 'postPath',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'jcr:primaryType': Type.String(), ':name': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    describeRoute({
      operationId: 'getNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    describeRoute({
      operationId: 'postNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ':operation': Type.Optional(Type.String()),
          deleteAuthorizable: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    describeRoute({
      operationId: 'deleteNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    describeRoute({
      operationId: 'postNodeRw',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ addMembers: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
