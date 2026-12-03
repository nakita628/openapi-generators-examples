import { Elysia, t } from 'elysia'
import { ActionPutidentitypolicyModel } from './model'

export const actionPutidentitypolicy = new Elysia()
  .get('/#Action=PutIdentityPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutidentitypolicyModel.GET_PutIdentityPolicyQuery,
    headers: ActionPutidentitypolicyModel.GET_PutIdentityPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_PutIdentityPolicy',
    },
  })
  .post('/#Action=PutIdentityPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutidentitypolicyModel.POST_PutIdentityPolicyQuery,
    headers: ActionPutidentitypolicyModel.POST_PutIdentityPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_PutIdentityPolicy',
    },
  })
