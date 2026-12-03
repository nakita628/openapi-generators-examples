import { Elysia, t } from 'elysia'
import { ActionDeleteidentitypolicyModel } from './model'

export const actionDeleteidentitypolicy = new Elysia()
  .get('/#Action=DeleteIdentityPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteidentitypolicyModel.GET_DeleteIdentityPolicyQuery,
    headers: ActionDeleteidentitypolicyModel.GET_DeleteIdentityPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteIdentityPolicy',
    },
  })
  .post('/#Action=DeleteIdentityPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteidentitypolicyModel.POST_DeleteIdentityPolicyQuery,
    headers: ActionDeleteidentitypolicyModel.POST_DeleteIdentityPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteIdentityPolicy',
    },
  })
