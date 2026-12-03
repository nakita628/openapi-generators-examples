import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ReplicationGroupId: v.string(),
        Force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CompleteMigration'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('CompleteMigration'), Version: v.literal('2015-02-02') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
