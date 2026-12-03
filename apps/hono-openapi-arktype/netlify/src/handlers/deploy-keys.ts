import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeployKeySchema, ErrorResponse } from '../components'

export const deployKeysHandler = new Hono()
  .get(
    '/deploy_keys',
    describeRoute({
      operationId: 'listDeployKeys',
      summary: 'List deploy keys',
      tags: ['deployKey'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(DeployKeySchema).array()) } },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploy_keys',
    describeRoute({
      operationId: 'createDeployKey',
      summary: 'Create a deploy key',
      tags: ['deployKey'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(DeployKeySchema) } },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy_keys/:key_id',
    describeRoute({
      operationId: 'getDeployKey',
      summary: 'Get a deploy key',
      tags: ['deployKey'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeployKeySchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ key_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deploy_keys/:key_id',
    describeRoute({
      operationId: 'deleteDeployKey',
      summary: 'Delete a deploy key',
      tags: ['deployKey'],
      responses: { '204': { description: 'Not Content' }, default: ErrorResponse },
    }),
    validator('param', type({ key_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
