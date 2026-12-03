import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BuildSchema, ErrorResponse } from '../components'

export const buildsHandler = new Hono()
  .get(
    '/builds/:build_id',
    describeRoute({
      operationId: 'getSiteBuild',
      summary: 'Get a build',
      tags: ['build'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BuildSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/log',
    describeRoute({
      operationId: 'updateSiteBuildLog',
      summary: 'Add a message to a build log',
      tags: ['buildLogMsg'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/start',
    describeRoute({
      operationId: 'notifyBuildStart',
      summary: 'Mark a build as started',
      tags: ['build'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildbot_version: Schema.optionalKey(Schema.String),
          build_version: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
