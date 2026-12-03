import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SuccessResponseSchema, TagResponseSchema, TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get(
    '/tag',
    describeRoute({
      summary: 'Get Tag',
      description: 'Get tag information',
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'Tag information',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagResponseSchema)) },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag/remove',
    describeRoute({
      summary: 'Remove Tag',
      description: 'Remove a tag',
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'Tag removed successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TagRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
