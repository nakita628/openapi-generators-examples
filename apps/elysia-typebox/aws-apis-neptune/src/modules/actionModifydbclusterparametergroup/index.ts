import { Elysia, t } from 'elysia'
import {
  ApplyMethodSchema,
  BooleanSchema,
  ParameterSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifydbclusterparametergroupModel } from './model'

export const actionModifydbclusterparametergroup = new Elysia()
  .model({
    ApplyMethod: ApplyMethodSchema,
    Boolean: BooleanSchema,
    Parameter: ParameterSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterparametergroupModel.GET_ModifyDBClusterParameterGroupQuery,
    headers: ActionModifydbclusterparametergroupModel.GET_ModifyDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      operationId: 'GET_ModifyDBClusterParameterGroup',
    },
  })
  .post('/#Action=ModifyDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterparametergroupModel.POST_ModifyDBClusterParameterGroupQuery,
    headers: ActionModifydbclusterparametergroupModel.POST_ModifyDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      operationId: 'POST_ModifyDBClusterParameterGroup',
    },
  })
