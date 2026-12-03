import { Elysia, t } from 'elysia'
import { ActionModifyaquaconfigurationModel } from './model'

export const actionModifyaquaconfiguration = new Elysia()
  .get('/#Action=ModifyAquaConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyaquaconfigurationModel.GET_ModifyAquaConfigurationQuery,
    headers: ActionModifyaquaconfigurationModel.GET_ModifyAquaConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
      operationId: 'GET_ModifyAquaConfiguration',
    },
  })
  .post('/#Action=ModifyAquaConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyaquaconfigurationModel.POST_ModifyAquaConfigurationQuery,
    headers: ActionModifyaquaconfigurationModel.POST_ModifyAquaConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
      operationId: 'POST_ModifyAquaConfiguration',
    },
  })
