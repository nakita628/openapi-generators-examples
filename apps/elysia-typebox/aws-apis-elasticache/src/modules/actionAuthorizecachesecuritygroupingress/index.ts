import { Elysia, t } from 'elysia'
import { ActionAuthorizecachesecuritygroupingressModel } from './model'

export const actionAuthorizecachesecuritygroupingress = new Elysia()
  .get('/#Action=AuthorizeCacheSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAuthorizecachesecuritygroupingressModel.GET_AuthorizeCacheSecurityGroupIngressQuery,
    headers:
      ActionAuthorizecachesecuritygroupingressModel.GET_AuthorizeCacheSecurityGroupIngressHeaders,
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
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      operationId: 'GET_AuthorizeCacheSecurityGroupIngress',
    },
  })
  .post('/#Action=AuthorizeCacheSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAuthorizecachesecuritygroupingressModel.POST_AuthorizeCacheSecurityGroupIngressQuery,
    headers:
      ActionAuthorizecachesecuritygroupingressModel.POST_AuthorizeCacheSecurityGroupIngressHeaders,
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
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      operationId: 'POST_AuthorizeCacheSecurityGroupIngress',
    },
  })
