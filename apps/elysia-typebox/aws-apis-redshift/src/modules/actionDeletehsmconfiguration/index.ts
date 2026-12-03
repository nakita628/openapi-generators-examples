import { Elysia, t } from 'elysia'
import { ActionDeletehsmconfigurationModel } from './model'

export const actionDeletehsmconfiguration = new Elysia()
  .get('/#Action=DeleteHsmConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletehsmconfigurationModel.GET_DeleteHsmConfigurationQuery,
    headers: ActionDeletehsmconfigurationModel.GET_DeleteHsmConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      operationId: 'GET_DeleteHsmConfiguration',
    },
  })
  .post('/#Action=DeleteHsmConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletehsmconfigurationModel.POST_DeleteHsmConfigurationQuery,
    headers: ActionDeletehsmconfigurationModel.POST_DeleteHsmConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      operationId: 'POST_DeleteHsmConfiguration',
    },
  })
