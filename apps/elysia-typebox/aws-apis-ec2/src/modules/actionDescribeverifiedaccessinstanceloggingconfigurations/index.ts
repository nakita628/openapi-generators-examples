import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeverifiedaccessinstanceloggingconfigurationsModel } from './model'

export const actionDescribeverifiedaccessinstanceloggingconfigurations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeverifiedaccessinstanceloggingconfigurationsModel.GET_DescribeVerifiedAccessInstanceLoggingConfigurationsQuery,
    headers:
      ActionDescribeverifiedaccessinstanceloggingconfigurationsModel.GET_DescribeVerifiedAccessInstanceLoggingConfigurationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
      operationId: 'GET_DescribeVerifiedAccessInstanceLoggingConfigurations',
    },
  })
  .post(
    '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionDescribeverifiedaccessinstanceloggingconfigurationsModel.POST_DescribeVerifiedAccessInstanceLoggingConfigurationsQuery,
      headers:
        ActionDescribeverifiedaccessinstanceloggingconfigurationsModel.POST_DescribeVerifiedAccessInstanceLoggingConfigurationsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description:
          'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
        operationId: 'POST_DescribeVerifiedAccessInstanceLoggingConfigurations',
      },
    },
  )
