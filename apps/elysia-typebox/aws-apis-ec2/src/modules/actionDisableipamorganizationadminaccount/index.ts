import { Elysia, t } from 'elysia'
import { ActionDisableipamorganizationadminaccountModel } from './model'

export const actionDisableipamorganizationadminaccount = new Elysia()
  .get('/#Action=DisableIpamOrganizationAdminAccount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisableipamorganizationadminaccountModel.GET_DisableIpamOrganizationAdminAccountQuery,
    headers:
      ActionDisableipamorganizationadminaccountModel.GET_DisableIpamOrganizationAdminAccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disable the IPAM account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
      operationId: 'GET_DisableIpamOrganizationAdminAccount',
    },
  })
  .post('/#Action=DisableIpamOrganizationAdminAccount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisableipamorganizationadminaccountModel.POST_DisableIpamOrganizationAdminAccountQuery,
    headers:
      ActionDisableipamorganizationadminaccountModel.POST_DisableIpamOrganizationAdminAccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disable the IPAM account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
      operationId: 'POST_DisableIpamOrganizationAdminAccount',
    },
  })
