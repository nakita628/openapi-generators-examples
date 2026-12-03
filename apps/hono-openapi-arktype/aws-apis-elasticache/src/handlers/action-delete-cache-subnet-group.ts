import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        CacheSubnetGroupName: 'string',
        Action: "'DeleteCacheSubnetGroup'",
        Version: "'2015-02-02'",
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
    validator('query', type({ Action: "'DeleteCacheSubnetGroup'", Version: "'2015-02-02'" })),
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
