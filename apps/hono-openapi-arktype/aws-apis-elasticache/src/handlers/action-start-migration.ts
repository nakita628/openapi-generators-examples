import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ReplicationGroupId: 'string',
        CustomerNodeEndpointList: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'Address?': type(StringSchema).and(
                type('unknown').describe('The address of the node endpoint'),
              ),
              'Port?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(type('unknown').describe('The port of the node endpoint')),
            }).describe('The endpoint from which data should be migrated.'),
          ).array(),
        ),
        Action: "'StartMigration'",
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
    validator('query', type({ Action: "'StartMigration'", Version: "'2015-02-02'" })),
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
