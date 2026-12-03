import { Elysia, t } from 'elysia'
import { ActionUpdateserviceaccesspoliciesModel } from './model'

export const actionUpdateserviceaccesspolicies = new Elysia()
  .get('/#Action=UpdateServiceAccessPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateserviceaccesspoliciesModel.GET_UpdateServiceAccessPoliciesQuery,
    headers: ActionUpdateserviceaccesspoliciesModel.GET_UpdateServiceAccessPoliciesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
      operationId: 'GET_UpdateServiceAccessPolicies',
    },
  })
  .post('/#Action=UpdateServiceAccessPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateserviceaccesspoliciesModel.POST_UpdateServiceAccessPoliciesQuery,
    headers: ActionUpdateserviceaccesspoliciesModel.POST_UpdateServiceAccessPoliciesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
      operationId: 'POST_UpdateServiceAccessPolicies',
    },
  })
