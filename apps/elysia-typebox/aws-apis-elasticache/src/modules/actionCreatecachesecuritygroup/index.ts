import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatecachesecuritygroupModel } from './model'

export const actionCreatecachesecuritygroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateCacheSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecachesecuritygroupModel.GET_CreateCacheSecurityGroupQuery,
    headers: ActionCreatecachesecuritygroupModel.GET_CreateCacheSecurityGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      operationId: 'GET_CreateCacheSecurityGroup',
    },
  })
  .post('/#Action=CreateCacheSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecachesecuritygroupModel.POST_CreateCacheSecurityGroupQuery,
    headers: ActionCreatecachesecuritygroupModel.POST_CreateCacheSecurityGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      operationId: 'POST_CreateCacheSecurityGroup',
    },
  })
