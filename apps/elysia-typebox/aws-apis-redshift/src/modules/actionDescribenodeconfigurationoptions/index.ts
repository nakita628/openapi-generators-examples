import { Elysia, t } from 'elysia'
import {
  NodeConfigurationOptionsFilterSchema,
  NodeConfigurationOptionsFilterNameSchema,
  OperatorTypeSchema,
  StringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { ActionDescribenodeconfigurationoptionsModel } from './model'

export const actionDescribenodeconfigurationoptions = new Elysia()
  .model({
    NodeConfigurationOptionsFilter: NodeConfigurationOptionsFilterSchema,
    NodeConfigurationOptionsFilterName: NodeConfigurationOptionsFilterNameSchema,
    OperatorType: OperatorTypeSchema,
    String: StringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .get('/#Action=DescribeNodeConfigurationOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenodeconfigurationoptionsModel.GET_DescribeNodeConfigurationOptionsQuery,
    headers:
      ActionDescribenodeconfigurationoptionsModel.GET_DescribeNodeConfigurationOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      operationId: 'GET_DescribeNodeConfigurationOptions',
    },
  })
  .post('/#Action=DescribeNodeConfigurationOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenodeconfigurationoptionsModel.POST_DescribeNodeConfigurationOptionsQuery,
    headers:
      ActionDescribenodeconfigurationoptionsModel.POST_DescribeNodeConfigurationOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      operationId: 'POST_DescribeNodeConfigurationOptions',
    },
  })
