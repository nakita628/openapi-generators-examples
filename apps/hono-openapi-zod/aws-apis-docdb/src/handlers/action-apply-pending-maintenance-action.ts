import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ResourceIdentifier: z.string(),
        ApplyAction: z.string(),
        OptInType: z.string(),
        Action: z.literal('ApplyPendingMaintenanceAction'),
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
      z.object({
        Action: z.literal('ApplyPendingMaintenanceAction'),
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
