import { Elysia, t } from 'elysia'
import { ActionListsamlprovidersModel } from './model'

export const actionListsamlproviders = new Elysia()
  .get('/#Action=ListSAMLProviders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsamlprovidersModel.GET_ListSAMLProvidersQuery,
    headers: ActionListsamlprovidersModel.GET_ListSAMLProvidersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see <a>GetSAMLProvider</a>.</p> <important> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </important>',
      operationId: 'GET_ListSAMLProviders',
    },
  })
  .post('/#Action=ListSAMLProviders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsamlprovidersModel.POST_ListSAMLProvidersQuery,
    headers: ActionListsamlprovidersModel.POST_ListSAMLProvidersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see <a>GetSAMLProvider</a>.</p> <important> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </important>',
      operationId: 'POST_ListSAMLProviders',
    },
  })
