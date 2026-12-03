import { Elysia, t } from 'elysia'
import { ActionDeleteipamModel } from './model'

export const actionDeleteipam = new Elysia()
  .get('/#Action=DeleteIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipamModel.GET_DeleteIpamQuery,
    headers: ActionDeleteipamModel.GET_DeleteIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delete an IPAM. Deleting an IPAM removes all monitored data associated with the IPAM including the historical data for CIDRs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-ipam.html">Delete an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_DeleteIpam',
    },
  })
  .post('/#Action=DeleteIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipamModel.POST_DeleteIpamQuery,
    headers: ActionDeleteipamModel.POST_DeleteIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delete an IPAM. Deleting an IPAM removes all monitored data associated with the IPAM including the historical data for CIDRs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-ipam.html">Delete an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_DeleteIpam',
    },
  })
