import { Elysia, t } from 'elysia'
import { ActionDescribeorganizationsaccessModel } from './model'

export const actionDescribeorganizationsaccess = new Elysia()
  .get('/#Action=DescribeOrganizationsAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeorganizationsaccessModel.GET_DescribeOrganizationsAccessQuery,
    headers: ActionDescribeorganizationsaccessModel.GET_DescribeOrganizationsAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
      operationId: 'GET_DescribeOrganizationsAccess',
    },
  })
  .post('/#Action=DescribeOrganizationsAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeorganizationsaccessModel.POST_DescribeOrganizationsAccessQuery,
    headers: ActionDescribeorganizationsaccessModel.POST_DescribeOrganizationsAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
      operationId: 'POST_DescribeOrganizationsAccess',
    },
  })
