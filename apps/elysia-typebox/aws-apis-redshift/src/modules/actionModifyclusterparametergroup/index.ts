import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ParameterSchema,
  ParameterApplyTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyclusterparametergroupModel } from './model'

export const actionModifyclusterparametergroup = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Parameter: ParameterSchema,
    ParameterApplyType: ParameterApplyTypeSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclusterparametergroupModel.GET_ModifyClusterParameterGroupQuery,
    headers: ActionModifyclusterparametergroupModel.GET_ModifyClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_ModifyClusterParameterGroup',
    },
  })
  .post('/#Action=ModifyClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclusterparametergroupModel.POST_ModifyClusterParameterGroupQuery,
    headers: ActionModifyclusterparametergroupModel.POST_ModifyClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_ModifyClusterParameterGroup',
    },
  })
