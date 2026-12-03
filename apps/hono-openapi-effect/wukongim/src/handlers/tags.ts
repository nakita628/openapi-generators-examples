import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { TagResponseSchema } from '../components'

export const tagsHandler = new Hono().get(
  '/tags',
  describeRoute({
    summary: 'List Tags',
    description: 'Get list of all tags',
    tags: ['Tag'],
    responses: {
      '200': {
        description: 'List of tags',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagResponseSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
