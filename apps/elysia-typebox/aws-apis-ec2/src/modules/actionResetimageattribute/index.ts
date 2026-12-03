import { Elysia, t } from 'elysia'
import { ActionResetimageattributeModel } from './model'

export const actionResetimageattribute = new Elysia()
  .get('/#Action=ResetImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetimageattributeModel.GET_ResetImageAttributeQuery,
    headers: ActionResetimageattributeModel.GET_ResetImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Resets an attribute of an AMI to its default value.',
      operationId: 'GET_ResetImageAttribute',
    },
  })
  .post('/#Action=ResetImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetimageattributeModel.POST_ResetImageAttributeQuery,
    headers: ActionResetimageattributeModel.POST_ResetImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Resets an attribute of an AMI to its default value.',
      operationId: 'POST_ResetImageAttribute',
    },
  })
