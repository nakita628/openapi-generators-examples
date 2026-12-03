import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  SwitchoverReadReplicaResultSchema,
} from '../components'

export const actionSwitchoverReadReplicaHandler = new Hono()
  .get(
    '/#Action=SwitchoverReadReplica',
    describeRoute({
      operationId: 'GET_SwitchoverReadReplica',
      description:
        'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SwitchoverReadReplicaResultSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('SwitchoverReadReplica'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=SwitchoverReadReplica',
    describeRoute({
      operationId: 'POST_SwitchoverReadReplica',
      description:
        'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SwitchoverReadReplicaResultSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('SwitchoverReadReplica'), Version: z.literal('2014-10-31') }),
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
