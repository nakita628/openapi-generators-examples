import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ReplicationGroupId: 'string',
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CompleteMigration'",
        Version: "'2015-02-02'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'CompleteMigration'", Version: "'2015-02-02'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
