import { Elysia, t } from 'elysia'
import { ActionGetaccountauthorizationdetailsModel } from './model'

export const actionGetaccountauthorizationdetails = new Elysia()
  .get('/#Action=GetAccountAuthorizationDetails', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountauthorizationdetailsModel.GET_GetAccountAuthorizationDetailsQuery,
    headers: ActionGetaccountauthorizationdetailsModel.GET_GetAccountAuthorizationDetailsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account.</p> <note> <p>Policies returned by this operation are URL-encoded compliant with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in the Java SDK. Other languages and SDKs provide similar functionality.</p> </note> <p>You can optionally filter the results using the <code>Filter</code> parameter. You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'GET_GetAccountAuthorizationDetails',
    },
  })
  .post('/#Action=GetAccountAuthorizationDetails', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountauthorizationdetailsModel.POST_GetAccountAuthorizationDetailsQuery,
    headers: ActionGetaccountauthorizationdetailsModel.POST_GetAccountAuthorizationDetailsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account.</p> <note> <p>Policies returned by this operation are URL-encoded compliant with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in the Java SDK. Other languages and SDKs provide similar functionality.</p> </note> <p>You can optionally filter the results using the <code>Filter</code> parameter. You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p>',
      operationId: 'POST_GetAccountAuthorizationDetails',
    },
  })
