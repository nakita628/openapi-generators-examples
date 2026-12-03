import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  CompleteMigrationResponseSchema,
  ReplicationGroupNotUnderMigrationFaultSchema,
} from '../components'

export const actionCompleteMigrationHandler = new Hono()
  .get(
    '/#Action=CompleteMigration',
    describeRoute({
      operationId: 'GET_CompleteMigration',
      description: 'Complete the migration of data.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CompleteMigrationResponseSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'ReplicationGroupNotUnderMigrationFault',
          content: {
            'text/xml': { schema: resolver(ReplicationGroupNotUnderMigrationFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReplicationGroupId: z.string(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('CompleteMigration'),
        Version: z.literal('2015-02-02'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CompleteMigration',
    describeRoute({
      operationId: 'POST_CompleteMigration',
      description: 'Complete the migration of data.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CompleteMigrationResponseSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'ReplicationGroupNotUnderMigrationFault',
          content: {
            'text/xml': { schema: resolver(ReplicationGroupNotUnderMigrationFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CompleteMigration'), Version: z.literal('2015-02-02') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
