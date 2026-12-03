import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      description: 'List tags.\n**Access policy**: authenticated',
      operationId: 'TagList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortainerTagSchema))),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List tags',
      tags: ['tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    describeRoute({
      description: 'Create a new tag.\n**Access policy**: administrator',
      operationId: 'TagCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PortainerTagSchema)) },
          },
        },
        '409': { description: 'This name is already associated to a tag' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new tag',
      tags: ['tags'],
    }),
    validator('json', Schema.toStandardSchemaV1(TagsTagCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:id',
    describeRoute({
      description: 'Remove a tag.\n**Access policy**: administrator',
      operationId: 'TagDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Tag not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a tag',
      tags: ['tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
