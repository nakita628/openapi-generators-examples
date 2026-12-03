import { Elysia, t } from 'elysia'
import {
  ApplyMethodSchema,
  BooleanSchema,
  EngineModeListSchema,
  ParameterSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionResetdbparametergroupModel } from './model'

export const actionResetdbparametergroup = new Elysia()
  .model({
    ApplyMethod: ApplyMethodSchema,
    Boolean: BooleanSchema,
    EngineModeList: EngineModeListSchema,
    Parameter: ParameterSchema,
    String: StringSchema,
  })
  .get('/#Action=ResetDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetdbparametergroupModel.GET_ResetDBParameterGroupQuery,
    headers: ActionResetdbparametergroupModel.GET_ResetDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      operationId: 'GET_ResetDBParameterGroup',
    },
  })
  .post('/#Action=ResetDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetdbparametergroupModel.POST_ResetDBParameterGroupQuery,
    headers: ActionResetdbparametergroupModel.POST_ResetDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      operationId: 'POST_ResetDBParameterGroup',
    },
  })
