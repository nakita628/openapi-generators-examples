import { Elysia, t } from 'elysia'
import { ActionGetsmsattributesModel } from './model'

export const actionGetsmsattributes = new Elysia()
  .get('/#Action=GetSMSAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsmsattributesModel.GET_GetSMSAttributesQuery,
    headers: ActionGetsmsattributesModel.GET_GetSMSAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the settings for sending SMS messages from your Amazon Web Services account.</p> <p>These settings are set with the <code>SetSMSAttributes</code> action.</p>',
      operationId: 'GET_GetSMSAttributes',
    },
  })
  .post('/#Action=GetSMSAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsmsattributesModel.POST_GetSMSAttributesQuery,
    headers: ActionGetsmsattributesModel.POST_GetSMSAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the settings for sending SMS messages from your Amazon Web Services account.</p> <p>These settings are set with the <code>SetSMSAttributes</code> action.</p>',
      operationId: 'POST_GetSMSAttributes',
    },
  })
