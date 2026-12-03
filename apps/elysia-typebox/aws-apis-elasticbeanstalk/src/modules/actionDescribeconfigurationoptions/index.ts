import { Elysia, t } from 'elysia'
import {
  ConfigurationOptionNameSchema,
  OptionNamespaceSchema,
  OptionSpecificationSchema,
  ResourceNameSchema,
} from '../../components/schemas'
import { ActionDescribeconfigurationoptionsModel } from './model'

export const actionDescribeconfigurationoptions = new Elysia()
  .model({
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    OptionNamespace: OptionNamespaceSchema,
    OptionSpecification: OptionSpecificationSchema,
    ResourceName: ResourceNameSchema,
  })
  .get('/#Action=DescribeConfigurationOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconfigurationoptionsModel.GET_DescribeConfigurationOptionsQuery,
    headers: ActionDescribeconfigurationoptionsModel.GET_DescribeConfigurationOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
      operationId: 'GET_DescribeConfigurationOptions',
    },
  })
  .post('/#Action=DescribeConfigurationOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconfigurationoptionsModel.POST_DescribeConfigurationOptionsQuery,
    headers: ActionDescribeconfigurationoptionsModel.POST_DescribeConfigurationOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
      operationId: 'POST_DescribeConfigurationOptions',
    },
  })
