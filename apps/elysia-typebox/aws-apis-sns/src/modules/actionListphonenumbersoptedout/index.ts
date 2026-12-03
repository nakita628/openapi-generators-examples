import { Elysia, t } from 'elysia'
import { ActionListphonenumbersoptedoutModel } from './model'

export const actionListphonenumbersoptedout = new Elysia()
  .get('/#Action=ListPhoneNumbersOptedOut', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListphonenumbersoptedoutModel.GET_ListPhoneNumbersOptedOutQuery,
    headers: ActionListphonenumbersoptedoutModel.GET_ListPhoneNumbersOptedOutHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them.</p> <p>The results for <code>ListPhoneNumbersOptedOut</code> are paginated, and each page returns up to 100 phone numbers. If additional phone numbers are available after the first page of results, then a <code>NextToken</code> string will be returned. To receive the next page, you call <code>ListPhoneNumbersOptedOut</code> again using the <code>NextToken</code> string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null.</p>',
      operationId: 'GET_ListPhoneNumbersOptedOut',
    },
  })
  .post('/#Action=ListPhoneNumbersOptedOut', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListphonenumbersoptedoutModel.POST_ListPhoneNumbersOptedOutQuery,
    headers: ActionListphonenumbersoptedoutModel.POST_ListPhoneNumbersOptedOutHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them.</p> <p>The results for <code>ListPhoneNumbersOptedOut</code> are paginated, and each page returns up to 100 phone numbers. If additional phone numbers are available after the first page of results, then a <code>NextToken</code> string will be returned. To receive the next page, you call <code>ListPhoneNumbersOptedOut</code> again using the <code>NextToken</code> string received from the previous call. When there are no more records to return, <code>NextToken</code> will be null.</p>',
      operationId: 'POST_ListPhoneNumbersOptedOut',
    },
  })
