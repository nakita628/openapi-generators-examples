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

export const owlHandler = new Hono()
  .get(
    '/owl/ontology/dlquery/:query',
    describeRoute({
      operationId: 'get_dl_query',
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
      summary: 'Placeholder - use OWLery for now',
      tags: ['owl/ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owl/ontology/sparql/:query',
    describeRoute({
      operationId: 'get_sparql_query',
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
      summary: 'Placeholder - use direct SPARQL endpoint for now',
      tags: ['owl/ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
