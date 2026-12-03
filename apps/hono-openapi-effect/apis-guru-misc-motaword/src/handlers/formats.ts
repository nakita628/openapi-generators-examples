import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const formatsHandler = new Hono().get(
  '/formats',
  describeRoute({
    description: 'Get a list of supported formats for documents, style guides and extensions.\n',
    operationId: 'getFormats',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'A list of supported formats',
      },
    },
    security: [],
    summary: 'List of supported file formats',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
