import { Elysia, t } from 'elysia'
import { ActionListidentitypoliciesModel } from './model'

export const actionListidentitypolicies = new Elysia()
  .get('/#Action=ListIdentityPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListidentitypoliciesModel.GET_ListIdentityPoliciesQuery,
    headers: ActionListidentitypoliciesModel.GET_ListIdentityPoliciesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of sending authorization policies that are attached to the given identity (an email address or a domain). This API returns only a list. If you want the actual policy content, you can use <code>GetIdentityPolicies</code>.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ListIdentityPolicies',
    },
  })
  .post('/#Action=ListIdentityPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListidentitypoliciesModel.POST_ListIdentityPoliciesQuery,
    headers: ActionListidentitypoliciesModel.POST_ListIdentityPoliciesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of sending authorization policies that are attached to the given identity (an email address or a domain). This API returns only a list. If you want the actual policy content, you can use <code>GetIdentityPolicies</code>.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ListIdentityPolicies',
    },
  })
