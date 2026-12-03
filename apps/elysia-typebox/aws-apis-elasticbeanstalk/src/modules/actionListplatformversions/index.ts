import { Elysia, t } from 'elysia'
import {
  PlatformFilterSchema,
  PlatformFilterOperatorSchema,
  PlatformFilterTypeSchema,
  PlatformFilterValueSchema,
  PlatformFilterValueListSchema,
} from '../../components/schemas'
import { ActionListplatformversionsModel } from './model'

export const actionListplatformversions = new Elysia()
  .model({
    PlatformFilter: PlatformFilterSchema,
    PlatformFilterOperator: PlatformFilterOperatorSchema,
    PlatformFilterType: PlatformFilterTypeSchema,
    PlatformFilterValue: PlatformFilterValueSchema,
    PlatformFilterValueList: PlatformFilterValueListSchema,
  })
  .get('/#Action=ListPlatformVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListplatformversionsModel.GET_ListPlatformVersionsQuery,
    headers: ActionListplatformversionsModel.GET_ListPlatformVersionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the platform versions available for your account in an AWS Region. Provides summary information about each platform version. Compare to <a>DescribePlatformVersion</a>, which provides full details about a single platform version.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      operationId: 'GET_ListPlatformVersions',
    },
  })
  .post('/#Action=ListPlatformVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListplatformversionsModel.POST_ListPlatformVersionsQuery,
    headers: ActionListplatformversionsModel.POST_ListPlatformVersionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the platform versions available for your account in an AWS Region. Provides summary information about each platform version. Compare to <a>DescribePlatformVersion</a>, which provides full details about a single platform version.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      operationId: 'POST_ListPlatformVersions',
    },
  })
