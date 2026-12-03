import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NodeStatusChangeSchema,
  NodeSchema,
  NodeSandboxesSchema,
  NodeDetailSchema,
  _400Response,
  _401Response,
  _404Response,
  _409Response,
  _429Response,
  _500Response,
} from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    describeRoute({
      summary: 'List nodes',
      description: 'List all nodes',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned all nodes',
          content: { 'application/json': { schema: resolver(v.array(NodeSchema)) } },
        },
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          clusterID: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID',
    describeRoute({
      summary: 'Node info',
      description: 'Get node info',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the node',
          content: { 'application/json': { schema: resolver(NodeDetailSchema) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ nodeID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          clusterID: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeID',
    describeRoute({
      summary: 'Change node status',
      description: 'Change status of a node',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '204': { description: 'The node status was changed successfully' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ nodeID: v.string() })),
    validator('json', NodeStatusChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID/sandboxes',
    describeRoute({
      summary: 'Node sandboxes',
      description: 'List the sandboxes the API confirms are running on the node',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: "Successfully returned the node's sandboxes",
          content: { 'application/json': { schema: resolver(NodeSandboxesSchema) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', v.object({ nodeID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          clusterID: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
