import { Elysia, t } from 'elysia'
import { ActionDescribeserviceaccesspoliciesModel } from './model'

export const actionDescribeserviceaccesspolicies = new Elysia()
  .get('/#Action=DescribeServiceAccessPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeserviceaccesspoliciesModel.GET_DescribeServiceAccessPoliciesQuery,
    headers: ActionDescribeserviceaccesspoliciesModel.GET_DescribeServiceAccessPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the access policies that control access to the domain\'s document and search endpoints. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeServiceAccessPolicies',
    },
  })
  .post('/#Action=DescribeServiceAccessPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeserviceaccesspoliciesModel.POST_DescribeServiceAccessPoliciesQuery,
    headers: ActionDescribeserviceaccesspoliciesModel.POST_DescribeServiceAccessPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the access policies that control access to the domain\'s document and search endpoints. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeServiceAccessPolicies',
    },
  })
