import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBClusterRoleNotFoundFaultSchema,
} from '../components'

export const actionRemoveRoleFromDbClusterHandler = new Hono()
  .get(
    '/#Action=RemoveRoleFromDBCluster',
    describeRoute({
      operationId: 'GET_RemoveRoleFromDBCluster',
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBClusterRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterRoleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBClusterIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.optional(v.string()),
        Action: v.literal('RemoveRoleFromDBCluster'),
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
    '/#Action=RemoveRoleFromDBCluster',
    describeRoute({
      operationId: 'POST_RemoveRoleFromDBCluster',
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBClusterRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterRoleNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('RemoveRoleFromDBCluster'), Version: v.literal('2014-10-31') }),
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
