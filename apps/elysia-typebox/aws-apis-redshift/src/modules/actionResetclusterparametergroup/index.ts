import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ParameterSchema,
  ParameterApplyTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionResetclusterparametergroupModel } from './model'

export const actionResetclusterparametergroup = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Parameter: ParameterSchema,
    ParameterApplyType: ParameterApplyTypeSchema,
    String: StringSchema,
  })
  .get('/#Action=ResetClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetclusterparametergroupModel.GET_ResetClusterParameterGroupQuery,
    headers: ActionResetclusterparametergroupModel.GET_ResetClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      operationId: 'GET_ResetClusterParameterGroup',
    },
  })
  .post('/#Action=ResetClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetclusterparametergroupModel.POST_ResetClusterParameterGroupQuery,
    headers: ActionResetclusterparametergroupModel.POST_ResetClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      operationId: 'POST_ResetClusterParameterGroup',
    },
  })
