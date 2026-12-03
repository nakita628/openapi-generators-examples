import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DBClusterIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string().exactOptional(),
        Action: z.literal('AddRoleToDBCluster'),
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
      z.object({ Action: z.literal('AddRoleToDBCluster'), Version: z.literal('2014-10-31') }),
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
