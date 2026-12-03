import { Elysia, t } from 'elysia'
import {
  ApplicationNameSchema,
  ConfigurationOptionNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationOptionValueSchema,
  ConfigurationTemplateNameSchema,
  OptionNamespaceSchema,
  ResourceNameSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateconfigurationtemplateModel } from './model'

export const actionCreateconfigurationtemplate = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    ConfigurationOptionSetting: ConfigurationOptionSettingSchema,
    ConfigurationOptionValue: ConfigurationOptionValueSchema,
    ConfigurationTemplateName: ConfigurationTemplateNameSchema,
    OptionNamespace: OptionNamespaceSchema,
    ResourceName: ResourceNameSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=CreateConfigurationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateconfigurationtemplateModel.GET_CreateConfigurationTemplateQuery,
    headers: ActionCreateconfigurationtemplateModel.GET_CreateConfigurationTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
      operationId: 'GET_CreateConfigurationTemplate',
    },
  })
  .post('/#Action=CreateConfigurationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateconfigurationtemplateModel.POST_CreateConfigurationTemplateQuery,
    headers: ActionCreateconfigurationtemplateModel.POST_CreateConfigurationTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
      operationId: 'POST_CreateConfigurationTemplate',
    },
  })
