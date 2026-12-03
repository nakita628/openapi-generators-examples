import { Elysia, t } from 'elysia'
import { ActionCheckifphonenumberisoptedoutModel } from './model'

export const actionCheckifphonenumberisoptedout = new Elysia()
  .get('/#Action=CheckIfPhoneNumberIsOptedOut', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCheckifphonenumberisoptedoutModel.GET_CheckIfPhoneNumberIsOptedOutQuery,
    headers: ActionCheckifphonenumberisoptedoutModel.GET_CheckIfPhoneNumberIsOptedOutHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
      operationId: 'GET_CheckIfPhoneNumberIsOptedOut',
    },
  })
  .post('/#Action=CheckIfPhoneNumberIsOptedOut', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCheckifphonenumberisoptedoutModel.POST_CheckIfPhoneNumberIsOptedOutQuery,
    headers: ActionCheckifphonenumberisoptedoutModel.POST_CheckIfPhoneNumberIsOptedOutHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out.</p> <p>To resume sending messages, you can opt in the number by using the <code>OptInPhoneNumber</code> action.</p>',
      operationId: 'POST_CheckIfPhoneNumberIsOptedOut',
    },
  })
