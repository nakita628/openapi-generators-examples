import { Elysia, t } from 'elysia'
import { ParameterNameValueSchema, StringSchema } from '../../components/schemas'
import { ActionModifycacheparametergroupModel } from './model'

export const actionModifycacheparametergroup = new Elysia()
  .model({ ParameterNameValue: ParameterNameValueSchema, String: StringSchema })
  .get('/#Action=ModifyCacheParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycacheparametergroupModel.GET_ModifyCacheParameterGroupQuery,
    headers: ActionModifycacheparametergroupModel.GET_ModifyCacheParameterGroupHeaders,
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
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      operationId: 'GET_ModifyCacheParameterGroup',
    },
  })
  .post('/#Action=ModifyCacheParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycacheparametergroupModel.POST_ModifyCacheParameterGroupQuery,
    headers: ActionModifycacheparametergroupModel.POST_ModifyCacheParameterGroupHeaders,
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
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      operationId: 'POST_ModifyCacheParameterGroup',
    },
  })
