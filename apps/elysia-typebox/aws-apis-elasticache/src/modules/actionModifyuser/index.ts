import { Elysia, t } from 'elysia'
import {
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyuserModel } from './model'

export const actionModifyuser = new Elysia()
  .model({
    InputAuthenticationType: InputAuthenticationTypeSchema,
    PasswordListInput: PasswordListInputSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyuserModel.GET_ModifyUserQuery,
    headers: ActionModifyuserModel.GET_ModifyUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Changes user password(s) and/or access string.',
      operationId: 'GET_ModifyUser',
    },
  })
  .post('/#Action=ModifyUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyuserModel.POST_ModifyUserQuery,
    headers: ActionModifyuserModel.POST_ModifyUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Changes user password(s) and/or access string.',
      operationId: 'POST_ModifyUser',
    },
  })
