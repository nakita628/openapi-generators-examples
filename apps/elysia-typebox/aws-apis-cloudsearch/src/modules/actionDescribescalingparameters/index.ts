import { Elysia, t } from 'elysia'
import { ActionDescribescalingparametersModel } from './model'

export const actionDescribescalingparameters = new Elysia()
  .get('/#Action=DescribeScalingParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescalingparametersModel.GET_DescribeScalingParametersQuery,
    headers: ActionDescribescalingparametersModel.GET_DescribeScalingParametersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the scaling parameters configured for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeScalingParameters',
    },
  })
  .post('/#Action=DescribeScalingParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescalingparametersModel.POST_DescribeScalingParametersQuery,
    headers: ActionDescribescalingparametersModel.POST_DescribeScalingParametersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the scaling parameters configured for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeScalingParameters',
    },
  })
