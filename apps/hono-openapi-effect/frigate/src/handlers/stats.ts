import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const statsHandler = new Hono()
  .get(
    '/stats',
    describeRoute({
      tags: ['App'],
      summary: 'Stats',
      operationId: 'stats_stats_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/history',
    describeRoute({
      tags: ['App'],
      summary: 'Stats History',
      operationId: 'stats_history_stats_history_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ keys: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
