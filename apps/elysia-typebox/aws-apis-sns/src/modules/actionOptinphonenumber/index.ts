import { Elysia, t } from 'elysia'
import { ActionOptinphonenumberModel } from './model'

export const actionOptinphonenumber = new Elysia()
  .get('/#Action=OptInPhoneNumber', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionOptinphonenumberModel.GET_OptInPhoneNumberQuery,
    headers: ActionOptinphonenumberModel.GET_OptInPhoneNumberHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
      operationId: 'GET_OptInPhoneNumber',
    },
  })
  .post('/#Action=OptInPhoneNumber', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionOptinphonenumberModel.POST_OptInPhoneNumberQuery,
    headers: ActionOptinphonenumberModel.POST_OptInPhoneNumberHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number.</p> <p>You can opt in a phone number only once every 30 days.</p>',
      operationId: 'POST_OptInPhoneNumber',
    },
  })
