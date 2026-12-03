import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BuildStatusSchema, ErrorResponse } from '../components'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  describeRoute({
    operationId: 'getAccountBuildStatus',
    summary: "Get a team's build status",
    description:
      "Returns the team's counts of active, concurrency-pending, and enqueued builds, and its build minutes usage.",
    tags: ['build'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BuildStatusSchema))),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
