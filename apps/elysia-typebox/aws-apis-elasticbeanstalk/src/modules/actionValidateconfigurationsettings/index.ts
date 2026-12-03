import { Elysia, t } from 'elysia'
import {
  ConfigurationOptionNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationOptionValueSchema,
  OptionNamespaceSchema,
  ResourceNameSchema,
} from '../../components/schemas'
import { ActionValidateconfigurationsettingsModel } from './model'

export const actionValidateconfigurationsettings = new Elysia()
  .model({
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    ConfigurationOptionSetting: ConfigurationOptionSettingSchema,
    ConfigurationOptionValue: ConfigurationOptionValueSchema,
    OptionNamespace: OptionNamespaceSchema,
    ResourceName: ResourceNameSchema,
  })
  .get('/#Action=ValidateConfigurationSettings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionValidateconfigurationsettingsModel.GET_ValidateConfigurationSettingsQuery,
    headers: ActionValidateconfigurationsettingsModel.GET_ValidateConfigurationSettingsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>',
      operationId: 'GET_ValidateConfigurationSettings',
    },
  })
  .post('/#Action=ValidateConfigurationSettings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionValidateconfigurationsettingsModel.POST_ValidateConfigurationSettingsQuery,
    headers: ActionValidateconfigurationsettingsModel.POST_ValidateConfigurationSettingsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>',
      operationId: 'POST_ValidateConfigurationSettings',
    },
  })
