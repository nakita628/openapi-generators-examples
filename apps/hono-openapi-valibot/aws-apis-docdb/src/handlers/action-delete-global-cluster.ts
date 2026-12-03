import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        Action: v.literal('DeleteGlobalCluster'),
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
      v.object({ Action: v.literal('DeleteGlobalCluster'), Version: v.literal('2014-10-31') }),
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
