import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssociationSchema } from '../components'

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

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    describeRoute({
      operationId: 'get_identifier_mapper',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'TODO maps a list of identifiers from a source to a target',
      tags: ['identifier/mapper'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ source: Type.String(), target: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/',
    describeRoute({
      operationId: 'get_prefix_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of prefixes',
      tags: ['identifier/prefixes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/contract/:uri',
    describeRoute({
      operationId: 'get_prefix_contract',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns contracted URI',
      tags: ['identifier/prefixes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uri: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identifier/prefixes/expand/:id',
    describeRoute({
      operationId: 'get_prefix_expand',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns expanded URI',
      tags: ['identifier/prefixes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
