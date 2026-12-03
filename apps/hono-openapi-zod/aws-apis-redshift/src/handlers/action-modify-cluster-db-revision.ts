import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  ModifyClusterDbRevisionResultSchema,
  ClusterOnLatestRevisionFaultSchema,
} from '../components'

export const actionModifyClusterDbRevisionHandler = new Hono()
  .get(
    '/#Action=ModifyClusterDbRevision',
    describeRoute({
      operationId: 'GET_ModifyClusterDbRevision',
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterDbRevisionResultSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ClusterOnLatestRevisionFault',
          content: { 'text/xml': { schema: resolver(ClusterOnLatestRevisionFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        RevisionTarget: z.string().max(2147483647),
        Action: z.literal('ModifyClusterDbRevision'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=ModifyClusterDbRevision',
    describeRoute({
      operationId: 'POST_ModifyClusterDbRevision',
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClusterDbRevisionResultSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ClusterOnLatestRevisionFault',
          content: { 'text/xml': { schema: resolver(ClusterOnLatestRevisionFaultSchema) } },
        },
        '482': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyClusterDbRevision'), Version: z.literal('2012-12-01') }),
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
