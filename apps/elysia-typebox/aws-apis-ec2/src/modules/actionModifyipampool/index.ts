import { Elysia, t } from 'elysia'
import { RequestIpamResourceTagSchema, StringSchema } from '../../components/schemas'
import { ActionModifyipampoolModel } from './model'

export const actionModifyipampool = new Elysia()
  .model({ RequestIpamResourceTag: RequestIpamResourceTagSchema, String: StringSchema })
  .get('/#Action=ModifyIpamPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipampoolModel.GET_ModifyIpamPoolQuery,
    headers: ActionModifyipampoolModel.GET_ModifyIpamPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify the configurations of an IPAM pool.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/mod-pool-ipam.html">Modify a pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_ModifyIpamPool',
    },
  })
  .post('/#Action=ModifyIpamPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipampoolModel.POST_ModifyIpamPoolQuery,
    headers: ActionModifyipampoolModel.POST_ModifyIpamPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify the configurations of an IPAM pool.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/mod-pool-ipam.html">Modify a pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_ModifyIpamPool',
    },
  })
