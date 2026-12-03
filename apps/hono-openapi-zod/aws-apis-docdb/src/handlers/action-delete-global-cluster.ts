import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GlobalClusterNotFoundFaultSchema,
  InvalidGlobalClusterStateFaultSchema,
  DeleteGlobalClusterResultSchema,
} from '../components'

export const actionDeleteGlobalClusterHandler = new Hono()
  .get(
    '/#Action=DeleteGlobalCluster',
    describeRoute({
      operationId: 'GET_DeleteGlobalCluster',
      description:
        '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteGlobalClusterResultSchema) } },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidGlobalClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        Action: z.literal('DeleteGlobalCluster'),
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
    '/#Action=DeleteGlobalCluster',
    describeRoute({
      operationId: 'POST_DeleteGlobalCluster',
      description:
        '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteGlobalClusterResultSchema) } },
        },
        '480': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidGlobalClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteGlobalCluster'), Version: z.literal('2014-10-31') }),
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
