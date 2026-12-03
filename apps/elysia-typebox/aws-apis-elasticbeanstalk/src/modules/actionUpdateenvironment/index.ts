import { Elysia, t } from 'elysia'
import {
  ConfigurationOptionNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationOptionValueSchema,
  OptionNamespaceSchema,
  OptionSpecificationSchema,
  ResourceNameSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionUpdateenvironmentModel } from './model'

export const actionUpdateenvironment = new Elysia()
  .model({
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    ConfigurationOptionSetting: ConfigurationOptionSettingSchema,
    ConfigurationOptionValue: ConfigurationOptionValueSchema,
    OptionNamespace: OptionNamespaceSchema,
    OptionSpecification: OptionSpecificationSchema,
    ResourceName: ResourceNameSchema,
    String: StringSchema,
  })
  .get('/#Action=UpdateEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateenvironmentModel.GET_UpdateEnvironmentQuery,
    headers: ActionUpdateenvironmentModel.GET_UpdateEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>',
      operationId: 'GET_UpdateEnvironment',
    },
  })
  .post('/#Action=UpdateEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateenvironmentModel.POST_UpdateEnvironmentQuery,
    headers: ActionUpdateenvironmentModel.POST_UpdateEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>',
      operationId: 'POST_UpdateEnvironment',
    },
  })
