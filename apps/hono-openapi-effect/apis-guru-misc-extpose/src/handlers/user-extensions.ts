import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ExtensionSchema } from '../components'

export const userExtensionsHandler = new Hono().get(
  '/user-extensions',
  describeRoute({
    description:
      'This endpoint allows you to get list of your extensions including extensions from the watchlist.',
    operationId: 'getUserExtensions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExtensionSchema))),
          },
        },
        description: 'successful operation',
      },
      '400': { content: {}, description: 'Invalid status value' },
    },
    security: [{ api_key: [] }],
    summary: 'Get User Extensions',
    tags: ['user'],
  }),
  (c) => { throw new Error('Not implemented') },
)
