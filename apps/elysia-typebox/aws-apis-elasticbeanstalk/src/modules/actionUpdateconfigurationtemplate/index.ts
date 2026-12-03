import { Elysia, t } from 'elysia'
import {
  ConfigurationOptionNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationOptionValueSchema,
  OptionNamespaceSchema,
  OptionSpecificationSchema,
  ResourceNameSchema,
} from '../../components/schemas'
import { ActionUpdateconfigurationtemplateModel } from './model'

export const actionUpdateconfigurationtemplate = new Elysia()
  .model({
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    ConfigurationOptionSetting: ConfigurationOptionSettingSchema,
    ConfigurationOptionValue: ConfigurationOptionValueSchema,
    OptionNamespace: OptionNamespaceSchema,
    OptionSpecification: OptionSpecificationSchema,
    ResourceName: ResourceNameSchema,
  })
  .get('/#Action=UpdateConfigurationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateconfigurationtemplateModel.GET_UpdateConfigurationTemplateQuery,
    headers: ActionUpdateconfigurationtemplateModel.GET_UpdateConfigurationTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
      operationId: 'GET_UpdateConfigurationTemplate',
    },
  })
  .post('/#Action=UpdateConfigurationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateconfigurationtemplateModel.POST_UpdateConfigurationTemplateQuery,
    headers: ActionUpdateconfigurationtemplateModel.POST_UpdateConfigurationTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
      operationId: 'POST_UpdateConfigurationTemplate',
    },
  })
