import { Elysia, t } from 'elysia'
import { ActionDescribeconfigurationsetModel } from './model'

export const actionDescribeconfigurationset = new Elysia()
  .get('/#Action=DescribeConfigurationSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconfigurationsetModel.GET_DescribeConfigurationSetQuery,
    headers: ActionDescribeconfigurationsetModel.GET_DescribeConfigurationSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the details of the specified configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DescribeConfigurationSet',
    },
  })
  .post('/#Action=DescribeConfigurationSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconfigurationsetModel.POST_DescribeConfigurationSetQuery,
    headers: ActionDescribeconfigurationsetModel.POST_DescribeConfigurationSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the details of the specified configuration set. For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DescribeConfigurationSet',
    },
  })
