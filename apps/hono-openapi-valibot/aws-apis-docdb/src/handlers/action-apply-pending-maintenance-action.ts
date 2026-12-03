import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApplyPendingMaintenanceActionResultSchema,
  ResourceNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  InvalidDBInstanceStateFaultSchema,
} from '../components'

export const actionApplyPendingMaintenanceActionHandler = new Hono()
  .get(
    '/#Action=ApplyPendingMaintenanceAction',
    describeRoute({
      operationId: 'GET_ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplyPendingMaintenanceActionResultSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ResourceIdentifier: v.string(),
        ApplyAction: v.string(),
        OptInType: v.string(),
        Action: v.literal('ApplyPendingMaintenanceAction'),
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
    '/#Action=ApplyPendingMaintenanceAction',
    describeRoute({
      operationId: 'POST_ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplyPendingMaintenanceActionResultSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ApplyPendingMaintenanceAction'),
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
