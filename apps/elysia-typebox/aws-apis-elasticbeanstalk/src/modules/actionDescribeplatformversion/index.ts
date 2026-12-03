import { Elysia, t } from 'elysia'
import { ActionDescribeplatformversionModel } from './model'

export const actionDescribeplatformversion = new Elysia()
  .get('/#Action=DescribePlatformVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeplatformversionModel.GET_DescribePlatformVersionQuery,
    headers: ActionDescribeplatformversionModel.GET_DescribePlatformVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      operationId: 'GET_DescribePlatformVersion',
    },
  })
  .post('/#Action=DescribePlatformVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeplatformversionModel.POST_DescribePlatformVersionQuery,
    headers: ActionDescribeplatformversionModel.POST_DescribePlatformVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      operationId: 'POST_DescribePlatformVersion',
    },
  })
