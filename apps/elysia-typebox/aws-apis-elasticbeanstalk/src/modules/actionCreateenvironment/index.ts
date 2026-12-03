import { Elysia, t } from 'elysia'
import {
  ConfigurationOptionNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationOptionValueSchema,
  OptionNamespaceSchema,
  OptionSpecificationSchema,
  ResourceNameSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateenvironmentModel } from './model'

export const actionCreateenvironment = new Elysia()
  .model({
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    ConfigurationOptionSetting: ConfigurationOptionSettingSchema,
    ConfigurationOptionValue: ConfigurationOptionValueSchema,
    OptionNamespace: OptionNamespaceSchema,
    OptionSpecification: OptionSpecificationSchema,
    ResourceName: ResourceNameSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=CreateEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateenvironmentModel.GET_CreateEnvironmentQuery,
    headers: ActionCreateenvironmentModel.GET_CreateEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      operationId: 'GET_CreateEnvironment',
    },
  })
  .post('/#Action=CreateEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateenvironmentModel.POST_CreateEnvironmentQuery,
    headers: ActionCreateenvironmentModel.POST_CreateEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      operationId: 'POST_CreateEnvironment',
    },
  })
