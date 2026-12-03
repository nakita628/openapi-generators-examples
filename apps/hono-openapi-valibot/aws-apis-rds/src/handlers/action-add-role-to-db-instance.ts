import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBInstanceNotFoundFaultSchema,
  DBInstanceRoleAlreadyExistsFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  DBInstanceRoleQuotaExceededFaultSchema,
} from '../components'

export const actionAddRoleToDbInstanceHandler = new Hono()
  .get(
    '/#Action=AddRoleToDBInstance',
    describeRoute({
      operationId: 'GET_AddRoleToDBInstance',
      description:
        "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBInstanceRoleAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBInstanceRoleAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceRoleQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBInstanceRoleQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBInstanceIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.string(),
        Action: v.literal('AddRoleToDBInstance'),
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
    '/#Action=AddRoleToDBInstance',
    describeRoute({
      operationId: 'POST_AddRoleToDBInstance',
      description:
        "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBInstanceRoleAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBInstanceRoleAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '483': {
          description: 'DBInstanceRoleQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBInstanceRoleQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('AddRoleToDBInstance'), Version: v.literal('2014-10-31') }),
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
