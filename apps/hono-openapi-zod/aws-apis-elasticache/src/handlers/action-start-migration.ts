import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  StringSchema,
  StartMigrationResponseSchema,
  ReplicationGroupAlreadyUnderMigrationFaultSchema,
} from '../components'

export const actionStartMigrationHandler = new Hono()
  .get(
    '/#Action=StartMigration',
    describeRoute({
      operationId: 'GET_StartMigration',
      description: 'Start the migration of data.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartMigrationResponseSchema) } },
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
          description: 'ReplicationGroupAlreadyUnderMigrationFault',
          content: {
            'text/xml': { schema: resolver(ReplicationGroupAlreadyUnderMigrationFaultSchema) },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReplicationGroupId: z.string(),
        CustomerNodeEndpointList: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                Address: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'The address of the node endpoint' }),
                  )
                  .exactOptional(),
                Port: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z.any().meta({ description: 'The port of the node endpoint' }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'The endpoint from which data should be migrated.' }),
          ),
        ),
        Action: z.literal('StartMigration'),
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
    '/#Action=StartMigration',
    describeRoute({
      operationId: 'POST_StartMigration',
      description: 'Start the migration of data.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartMigrationResponseSchema) } },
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
          description: 'ReplicationGroupAlreadyUnderMigrationFault',
          content: {
            'text/xml': { schema: resolver(ReplicationGroupAlreadyUnderMigrationFaultSchema) },
          },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('StartMigration'), Version: z.literal('2015-02-02') }),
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
