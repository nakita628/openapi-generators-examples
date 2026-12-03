import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBClusterIdentifier: 'string',
        RoleArn: 'string',
        'FeatureName?': 'string',
        Action: "'AddRoleToDBCluster'",
        Version: "'2014-10-31'",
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
    validator('query', type({ Action: "'AddRoleToDBCluster'", Version: "'2014-10-31'" })),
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
