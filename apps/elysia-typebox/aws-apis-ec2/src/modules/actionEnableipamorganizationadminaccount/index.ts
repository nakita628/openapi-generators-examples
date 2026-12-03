import { Elysia, t } from 'elysia'
import { ActionEnableipamorganizationadminaccountModel } from './model'

export const actionEnableipamorganizationadminaccount = new Elysia()
  .get('/#Action=EnableIpamOrganizationAdminAccount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnableipamorganizationadminaccountModel.GET_EnableIpamOrganizationAdminAccountQuery,
    headers:
      ActionEnableipamorganizationadminaccountModel.GET_EnableIpamOrganizationAdminAccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
      operationId: 'GET_EnableIpamOrganizationAdminAccount',
    },
  })
  .post('/#Action=EnableIpamOrganizationAdminAccount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnableipamorganizationadminaccountModel.POST_EnableIpamOrganizationAdminAccountQuery,
    headers:
      ActionEnableipamorganizationadminaccountModel.POST_EnableIpamOrganizationAdminAccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enable an Organizations member account as the IPAM admin account. You cannot select the Organizations management account as the IPAM admin account. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/enable-integ-ipam.html">Enable integration with Organizations</a> in the <i>Amazon VPC IPAM User Guide</i>. ',
      operationId: 'POST_EnableIpamOrganizationAdminAccount',
    },
  })
