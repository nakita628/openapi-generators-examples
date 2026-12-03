import { Elysia, t } from 'elysia'
import { ParameterNameValueSchema, StringSchema } from '../../components/schemas'
import { ActionResetcacheparametergroupModel } from './model'

export const actionResetcacheparametergroup = new Elysia()
  .model({ ParameterNameValue: ParameterNameValueSchema, String: StringSchema })
  .get('/#Action=ResetCacheParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetcacheparametergroupModel.GET_ResetCacheParameterGroupQuery,
    headers: ActionResetcacheparametergroupModel.GET_ResetCacheParameterGroupHeaders,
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
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      operationId: 'GET_ResetCacheParameterGroup',
    },
  })
  .post('/#Action=ResetCacheParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetcacheparametergroupModel.POST_ResetCacheParameterGroupQuery,
    headers: ActionResetcacheparametergroupModel.POST_ResetCacheParameterGroupHeaders,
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
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      operationId: 'POST_ResetCacheParameterGroup',
    },
  })
