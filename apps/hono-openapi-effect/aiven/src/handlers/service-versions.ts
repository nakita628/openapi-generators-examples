import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ListServiceVersionsResponseSchema } from '../components'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  describeRoute({
    summary: 'List service versions',
    tags: ['Service'],
    operationId: 'ListServiceVersions',
    responses: {
      '200': {
        description: 'Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListServiceVersionsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        visible_until: Schema.Literals(['end-of-availability', 'end-of-life']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('end-of-availability')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
