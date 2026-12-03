import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TypesIndexNameSchema,
  IndicesCreateFromCreateFromSchema,
  IndicesCreateFrom200Response,
} from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IndicesCreateFromCreateFromSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IndicesCreateFromCreateFromSchema)),
    (c) => { throw new Error('Not implemented') },
  )
