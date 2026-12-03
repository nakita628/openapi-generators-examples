import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIndexNameSchema,
  IndicesCreateFromCreateFromSchema,
  IndicesCreateFrom200Response,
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

export const createFromHandler = new Hono()
  .put(
    '/_create_from/:source/:dest',
    describeRoute({
      tags: ['migration'],
      summary: 'Create an index from a source index',
      description:
        'Copy the mappings and settings from the source index to a destination index while allowing request settings and mappings to override the source values.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'Creating an index from source',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/create-index-from-source',
      },
      operationId: 'indices-create-from',
      responses: { '200': IndicesCreateFrom200Response },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    ),
    validator('json', toStandardSchemaV1(IndicesCreateFromCreateFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_create_from/:source/:dest',
    describeRoute({
      tags: ['migration'],
      summary: 'Create an index from a source index',
      description:
        'Copy the mappings and settings from the source index to a destination index while allowing request settings and mappings to override the source values.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'Creating an index from source',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/create-index-from-source',
      },
      operationId: 'indices-create-from-1',
      responses: { '200': IndicesCreateFrom200Response },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    ),
    validator('json', toStandardSchemaV1(IndicesCreateFromCreateFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
