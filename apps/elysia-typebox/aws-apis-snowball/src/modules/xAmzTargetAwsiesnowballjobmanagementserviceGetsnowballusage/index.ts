import { Elysia } from 'elysia'
import {
  GetSnowballUsageRequestSchema,
  GetSnowballUsageResultSchema,
  IntegerSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceGetsnowballusageModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceGetsnowballusage = new Elysia()
  .model({
    GetSnowballUsageRequest: GetSnowballUsageRequestSchema,
    GetSnowballUsageResult: GetSnowballUsageResultSchema,
    Integer: IntegerSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceGetsnowballusageModel.GetSnowballUsageHeaders,
      body: 'GetSnowballUsageRequest',
      response: { 200: 'GetSnowballUsageResult' },
      detail: {
        tags: [],
        description:
          '<p>Returns information about the Snow Family service limit for your account, and also the number of Snow devices your account has in use.</p> <p>The default service limit for the number of Snow devices that you can have at one time is 1. If you want to increase your service limit, contact Amazon Web Services Support.</p>',
        operationId: 'GetSnowballUsage',
      },
    },
  )
