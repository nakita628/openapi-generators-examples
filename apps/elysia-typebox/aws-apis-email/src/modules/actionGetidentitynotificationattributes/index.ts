import { Elysia, t } from 'elysia'
import { ActionGetidentitynotificationattributesModel } from './model'

export const actionGetidentitynotificationattributes = new Elysia()
  .get('/#Action=GetIdentityNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetidentitynotificationattributesModel.GET_GetIdentityNotificationAttributesQuery,
    headers:
      ActionGetidentitynotificationattributesModel.GET_GetIdentityNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes.</p> <p>This operation is throttled at one request per second and can only get notification attributes for up to 100 identities at a time.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_GetIdentityNotificationAttributes',
    },
  })
  .post('/#Action=GetIdentityNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetidentitynotificationattributesModel.POST_GetIdentityNotificationAttributesQuery,
    headers:
      ActionGetidentitynotificationattributesModel.POST_GetIdentityNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes.</p> <p>This operation is throttled at one request per second and can only get notification attributes for up to 100 identities at a time.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_GetIdentityNotificationAttributes',
    },
  })
