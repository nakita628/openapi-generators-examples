import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeverifiedaccesstrustprovidersModel } from './model'

export const actionDescribeverifiedaccesstrustproviders = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVerifiedAccessTrustProviders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeverifiedaccesstrustprovidersModel.GET_DescribeVerifiedAccessTrustProvidersQuery,
    headers:
      ActionDescribeverifiedaccesstrustprovidersModel.GET_DescribeVerifiedAccessTrustProvidersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe details of existing Verified Access trust providers.',
      operationId: 'GET_DescribeVerifiedAccessTrustProviders',
    },
  })
  .post('/#Action=DescribeVerifiedAccessTrustProviders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeverifiedaccesstrustprovidersModel.POST_DescribeVerifiedAccessTrustProvidersQuery,
    headers:
      ActionDescribeverifiedaccesstrustprovidersModel.POST_DescribeVerifiedAccessTrustProvidersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe details of existing Verified Access trust providers.',
      operationId: 'POST_DescribeVerifiedAccessTrustProviders',
    },
  })
