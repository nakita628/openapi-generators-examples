import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CacheSubnetGroupNotFoundFaultSchema, CacheSubnetGroupInUseSchema } from '../components'

export const actionDeleteCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteCacheSubnetGroup',
    describeRoute({
      operationId: 'GET_DeleteCacheSubnetGroup',
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CacheSubnetGroupInUse',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupInUseSchema) } },
        },
        '481': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        CacheSubnetGroupName: z.string(),
        Action: z.literal('DeleteCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=DeleteCacheSubnetGroup',
    describeRoute({
      operationId: 'POST_DeleteCacheSubnetGroup',
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CacheSubnetGroupInUse',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupInUseSchema) } },
        },
        '481': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheSubnetGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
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
