import { Elysia, t } from 'elysia'
import { ActionDescribeconfigurationsettingsModel } from './model'

export const actionDescribeconfigurationsettings = new Elysia()
  .get('/#Action=DescribeConfigurationSettings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconfigurationsettingsModel.GET_DescribeConfigurationSettingsQuery,
    headers: ActionDescribeconfigurationsettingsModel.GET_DescribeConfigurationSettingsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>',
      operationId: 'GET_DescribeConfigurationSettings',
    },
  })
  .post('/#Action=DescribeConfigurationSettings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconfigurationsettingsModel.POST_DescribeConfigurationSettingsQuery,
    headers: ActionDescribeconfigurationsettingsModel.POST_DescribeConfigurationSettingsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>',
      operationId: 'POST_DescribeConfigurationSettings',
    },
  })
