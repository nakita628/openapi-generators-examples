import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBInstanceIdentifier: v.string(),
        Action: v.literal('SwitchoverReadReplica'),
        Version: v.literal('2014-10-31'),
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
      v.object({ Action: v.literal('SwitchoverReadReplica'), Version: v.literal('2014-10-31') }),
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
