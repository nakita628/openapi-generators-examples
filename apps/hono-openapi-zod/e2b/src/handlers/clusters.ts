import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RigSchema,
  RigCapacityChangeSchema,
  RigInstanceSchema,
  RigErrorSchema,
  _400Response,
  _401Response,
  _404Response,
  _409Response,
  _429Response,
  _500Response,
  _501Response,
} from '../components'

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    describeRoute({
      summary: 'List rigs of a cluster',
      description:
        'List the orchestrator node pools ("rigs") of a cluster with a snapshot of their scaling groups. Forwarded to the cluster\'s edge service; a cluster with no rig management configured returns an empty list, and the local cluster answers 501.\n',
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the rigs of the cluster',
          content: { 'application/json': { schema: resolver(z.array(RigSchema)) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    describeRoute({
      summary: 'Set the capacity of a rig',
      description:
        "Set the desired instance count on the rig's scaling group. The value is passed to the cloud provider unchanged; violations of the group's bounds or conflicting concurrent operations surface as errors.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '202': { description: 'Capacity change accepted' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator('param', z.object({ clusterID: z.uuid(), rigID: z.string() })),
    validator('json', RigCapacityChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    describeRoute({
      summary: 'Terminate an instance of a rig',
      description:
        "Terminate an instance in whichever rig's scaling group it belongs to. The caller chooses whether the rig shrinks or the instance is replaced.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '202': { description: 'Instance termination accepted' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator('param', z.object({ clusterID: z.uuid(), instanceID: z.string() })),
    validator('query', z.object({ decrementDesired: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    describeRoute({
      summary: 'List the instances attached to a rig',
      description:
        "List the instances attached to the rig's scaling group with their creation time and transition state, sorted by instance ID.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the instances of the rig',
          content: { 'application/json': { schema: resolver(z.array(RigInstanceSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator('param', z.object({ clusterID: z.uuid(), rigID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    describeRoute({
      summary: 'List recent scaling errors of a rig',
      description:
        "List recent scaling errors on the rig's scaling group (e.g. failed instance creations due to resource exhaustion), newest first.\n",
      tags: ['admin'],
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully returned the scaling errors of the rig',
          content: { 'application/json': { schema: resolver(z.array(RigErrorSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '501': _501Response,
      },
    }),
    validator('param', z.object({ clusterID: z.uuid(), rigID: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
