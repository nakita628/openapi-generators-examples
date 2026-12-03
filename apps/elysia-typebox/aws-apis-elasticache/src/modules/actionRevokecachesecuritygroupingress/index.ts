import { Elysia, t } from 'elysia'
import { ActionRevokecachesecuritygroupingressModel } from './model'

export const actionRevokecachesecuritygroupingress = new Elysia()
  .get('/#Action=RevokeCacheSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokecachesecuritygroupingressModel.GET_RevokeCacheSecurityGroupIngressQuery,
    headers: ActionRevokecachesecuritygroupingressModel.GET_RevokeCacheSecurityGroupIngressHeaders,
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
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      operationId: 'GET_RevokeCacheSecurityGroupIngress',
    },
  })
  .post('/#Action=RevokeCacheSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokecachesecuritygroupingressModel.POST_RevokeCacheSecurityGroupIngressQuery,
    headers: ActionRevokecachesecuritygroupingressModel.POST_RevokeCacheSecurityGroupIngressHeaders,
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
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      operationId: 'POST_RevokeCacheSecurityGroupIngress',
    },
  })
