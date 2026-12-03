import { Elysia, t } from 'elysia'
import { ActionDescribeenvironmenthealthModel } from './model'

export const actionDescribeenvironmenthealth = new Elysia()
  .get('/#Action=DescribeEnvironmentHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmenthealthModel.GET_DescribeEnvironmentHealthQuery,
    headers: ActionDescribeenvironmenthealthModel.GET_DescribeEnvironmentHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      operationId: 'GET_DescribeEnvironmentHealth',
    },
  })
  .post('/#Action=DescribeEnvironmentHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeenvironmenthealthModel.POST_DescribeEnvironmentHealthQuery,
    headers: ActionDescribeenvironmenthealthModel.POST_DescribeEnvironmentHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      operationId: 'POST_DescribeEnvironmentHealth',
    },
  })
