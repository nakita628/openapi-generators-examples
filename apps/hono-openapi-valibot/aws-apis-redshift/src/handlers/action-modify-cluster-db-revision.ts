import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        RevisionTarget: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('ModifyClusterDbRevision'),
        Version: v.literal('2012-12-01'),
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
      v.object({ Action: v.literal('ModifyClusterDbRevision'), Version: v.literal('2012-12-01') }),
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
