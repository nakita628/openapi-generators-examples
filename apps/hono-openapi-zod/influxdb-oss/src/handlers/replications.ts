import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteID: z.string().exactOptional(),
        localBucketID: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('query', z.object({ validate: z.stringbool().default(false).exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ replicationID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ replicationID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ replicationID: z.string() })),
    validator('query', z.object({ validate: z.stringbool().default(false).exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
    validator('param', z.object({ replicationID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
