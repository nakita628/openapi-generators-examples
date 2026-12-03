import { Elysia, t } from 'elysia'
import { ActionApplysecuritygroupstoclientvpntargetnetworkModel } from './model'

export const actionApplysecuritygroupstoclientvpntargetnetwork = new Elysia()
  .get('/#Action=ApplySecurityGroupsToClientVpnTargetNetwork', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionApplysecuritygroupstoclientvpntargetnetworkModel.GET_ApplySecurityGroupsToClientVpnTargetNetworkQuery,
    headers:
      ActionApplysecuritygroupstoclientvpntargetnetworkModel.GET_ApplySecurityGroupsToClientVpnTargetNetworkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
      operationId: 'GET_ApplySecurityGroupsToClientVpnTargetNetwork',
    },
  })
  .post('/#Action=ApplySecurityGroupsToClientVpnTargetNetwork', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionApplysecuritygroupstoclientvpntargetnetworkModel.POST_ApplySecurityGroupsToClientVpnTargetNetworkQuery,
    headers:
      ActionApplysecuritygroupstoclientvpntargetnetworkModel.POST_ApplySecurityGroupsToClientVpnTargetNetworkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
      operationId: 'POST_ApplySecurityGroupsToClientVpnTargetNetwork',
    },
  })
