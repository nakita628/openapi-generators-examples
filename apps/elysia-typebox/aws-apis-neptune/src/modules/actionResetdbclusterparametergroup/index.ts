import { Elysia, t } from 'elysia'
import {
  ApplyMethodSchema,
  BooleanSchema,
  ParameterSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionResetdbclusterparametergroupModel } from './model'

export const actionResetdbclusterparametergroup = new Elysia()
  .model({
    ApplyMethod: ApplyMethodSchema,
    Boolean: BooleanSchema,
    Parameter: ParameterSchema,
    String: StringSchema,
  })
  .get('/#Action=ResetDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetdbclusterparametergroupModel.GET_ResetDBClusterParameterGroupQuery,
    headers: ActionResetdbclusterparametergroupModel.GET_ResetDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      operationId: 'GET_ResetDBClusterParameterGroup',
    },
  })
  .post('/#Action=ResetDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetdbclusterparametergroupModel.POST_ResetDBClusterParameterGroupQuery,
    headers: ActionResetdbclusterparametergroupModel.POST_ResetDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      operationId: 'POST_ResetDBClusterParameterGroup',
    },
  })
