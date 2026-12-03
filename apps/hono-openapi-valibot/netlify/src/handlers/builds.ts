import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(BuildSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ build_id: v.string() })),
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
    validator('param', v.object({ build_id: v.string() })),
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
    validator('param', v.object({ build_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ buildbot_version: v.string(), build_version: v.string(), task_id: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
