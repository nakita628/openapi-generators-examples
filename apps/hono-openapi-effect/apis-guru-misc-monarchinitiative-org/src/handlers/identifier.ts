import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AssociationSchema } from '../components'

export const identifierHandler = new Hono()
  .get(
    '/identifier/mapper/:source/:target/',
    describeRoute({
      operationId: 'get_identifier_mapper',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
