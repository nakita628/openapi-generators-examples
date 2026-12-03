import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatecachesubnetgroupModel } from './model'

export const actionCreatecachesubnetgroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateCacheSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecachesubnetgroupModel.GET_CreateCacheSubnetGroupQuery,
    headers: ActionCreatecachesubnetgroupModel.GET_CreateCacheSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      operationId: 'GET_CreateCacheSubnetGroup',
    },
  })
  .post('/#Action=CreateCacheSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecachesubnetgroupModel.POST_CreateCacheSubnetGroupQuery,
    headers: ActionCreatecachesubnetgroupModel.POST_CreateCacheSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      operationId: 'POST_CreateCacheSubnetGroup',
    },
  })
