import { Elysia, t } from 'elysia'
import {
  ApplyMethodSchema,
  BooleanSchema,
  ParameterSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifydbparametergroupModel } from './model'

export const actionModifydbparametergroup = new Elysia()
  .model({
    ApplyMethod: ApplyMethodSchema,
    Boolean: BooleanSchema,
    Parameter: ParameterSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbparametergroupModel.GET_ModifyDBParameterGroupQuery,
    headers: ActionModifydbparametergroupModel.GET_ModifyDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB instance associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      operationId: 'GET_ModifyDBParameterGroup',
    },
  })
  .post('/#Action=ModifyDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbparametergroupModel.POST_ModifyDBParameterGroupQuery,
    headers: ActionModifydbparametergroupModel.POST_ModifyDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB instance associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      operationId: 'POST_ModifyDBParameterGroup',
    },
  })
