import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ReplicationSchema,
  ReplicationsSchema,
  ReplicationCreationRequestSchema,
  ReplicationUpdateRequestSchema,
  GeneralServerErrorResponse,
} from '../components'

export const replicationsHandler = new Hono()
  .get(
    '/replications',
    describeRoute({
      operationId: 'GetReplications',
      tags: ['Replications'],
      summary: 'List all replications',
      responses: {
        '200': {
          description: 'List of replications',
          content: { 'application/json': { schema: resolver(ReplicationsSchema) } },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        remoteID: v.optional(v.string()),
        localBucketID: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications',
    describeRoute({
      operationId: 'PostReplication',
      tags: ['Replications'],
      summary: 'Register a new replication',
      responses: {
        '201': {
          description: 'Replication saved',
          content: { 'application/json': { schema: resolver(ReplicationSchema) } },
        },
        '204': { description: 'Replication validated, but not saved' },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', ReplicationCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/replications/:replicationID',
    describeRoute({
      operationId: 'GetReplicationByID',
      tags: ['Replications'],
      summary: 'Retrieve a replication',
      responses: {
        '200': {
          description: 'Replication',
          content: { 'application/json': { schema: resolver(ReplicationSchema) } },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ replicationID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/replications/:replicationID',
    describeRoute({
      operationId: 'DeleteReplicationByID',
      tags: ['Replications'],
      summary: 'Delete a replication',
      responses: {
        '204': { description: 'Replication deleted.' },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ replicationID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/replications/:replicationID',
    describeRoute({
      operationId: 'PatchReplicationByID',
      tags: ['Replications'],
      summary: 'Update a replication',
      responses: {
        '200': {
          description: 'Updated information saved',
          content: { 'application/json': { schema: resolver(ReplicationSchema) } },
        },
        '204': { description: 'Updated replication validated, but not saved' },
        '400': GeneralServerErrorResponse,
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ replicationID: v.string() })),
    validator(
      'query',
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', ReplicationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/replications/:replicationID/validate',
    describeRoute({
      operationId: 'PostValidateReplicationByID',
      tags: ['Replications'],
      summary: 'Validate a replication',
      responses: {
        '204': { description: 'Replication is valid' },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', v.object({ replicationID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
