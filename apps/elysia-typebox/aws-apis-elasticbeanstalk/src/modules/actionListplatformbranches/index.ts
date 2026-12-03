import { Elysia, t } from 'elysia'
import {
  SearchFilterSchema,
  SearchFilterAttributeSchema,
  SearchFilterOperatorSchema,
  SearchFilterValueSchema,
  SearchFilterValuesSchema,
} from '../../components/schemas'
import { ActionListplatformbranchesModel } from './model'

export const actionListplatformbranches = new Elysia()
  .model({
    SearchFilter: SearchFilterSchema,
    SearchFilterAttribute: SearchFilterAttributeSchema,
    SearchFilterOperator: SearchFilterOperatorSchema,
    SearchFilterValue: SearchFilterValueSchema,
    SearchFilterValues: SearchFilterValuesSchema,
  })
  .get('/#Action=ListPlatformBranches', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListplatformbranchesModel.GET_ListPlatformBranchesQuery,
    headers: ActionListplatformbranchesModel.GET_ListPlatformBranchesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      operationId: 'GET_ListPlatformBranches',
    },
  })
  .post('/#Action=ListPlatformBranches', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListplatformbranchesModel.POST_ListPlatformBranchesQuery,
    headers: ActionListplatformbranchesModel.POST_ListPlatformBranchesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      operationId: 'POST_ListPlatformBranches',
    },
  })
