import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  DBClusterRoleAlreadyExistsFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBClusterRoleQuotaExceededFaultSchema,
} from '../components'

export const actionAddRoleToDbClusterHandler = new Hono()
  .get(
    '/#Action=AddRoleToDBCluster',
    describeRoute({
      operationId: 'GET_AddRoleToDBCluster',
      description:
        'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBClusterRoleAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterRoleAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '483': {
          description: 'DBClusterRoleQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterRoleQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBClusterIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.optional(v.string()),
        Action: v.literal('AddRoleToDBCluster'),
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
    '/#Action=AddRoleToDBCluster',
    describeRoute({
      operationId: 'POST_AddRoleToDBCluster',
      description:
        'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBClusterRoleAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterRoleAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '483': {
          description: 'DBClusterRoleQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterRoleQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('AddRoleToDBCluster'), Version: v.literal('2014-10-31') }),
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
