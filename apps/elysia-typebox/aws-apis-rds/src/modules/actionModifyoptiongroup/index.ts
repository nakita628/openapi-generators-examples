import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  DBSecurityGroupNameListSchema,
  IntegerOptionalSchema,
  OptionConfigurationSchema,
  OptionSettingSchema,
  OptionSettingsListSchema,
  StringSchema,
  VpcSecurityGroupIdListSchema,
} from '../../components/schemas'
import { ActionModifyoptiongroupModel } from './model'

export const actionModifyoptiongroup = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DBSecurityGroupNameList: DBSecurityGroupNameListSchema,
    IntegerOptional: IntegerOptionalSchema,
    OptionConfiguration: OptionConfigurationSchema,
    OptionSetting: OptionSettingSchema,
    OptionSettingsList: OptionSettingsListSchema,
    String: StringSchema,
    VpcSecurityGroupIdList: VpcSecurityGroupIdListSchema,
  })
  .get('/#Action=ModifyOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyoptiongroupModel.GET_ModifyOptionGroupQuery,
    headers: ActionModifyoptiongroupModel.GET_ModifyOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies an existing option group.',
      operationId: 'GET_ModifyOptionGroup',
    },
  })
  .post('/#Action=ModifyOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyoptiongroupModel.POST_ModifyOptionGroupQuery,
    headers: ActionModifyoptiongroupModel.POST_ModifyOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies an existing option group.',
      operationId: 'POST_ModifyOptionGroup',
    },
  })
