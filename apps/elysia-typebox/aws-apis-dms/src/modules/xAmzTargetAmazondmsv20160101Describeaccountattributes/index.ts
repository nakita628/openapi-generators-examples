import { Elysia } from 'elysia'
import {
  AccountQuotaSchema,
  AccountQuotaListSchema,
  DescribeAccountAttributesMessageSchema,
  DescribeAccountAttributesResponseSchema,
  LongSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeaccountattributesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeaccountattributes = new Elysia()
  .model({
    AccountQuota: AccountQuotaSchema,
    AccountQuotaList: AccountQuotaListSchema,
    DescribeAccountAttributesMessage: DescribeAccountAttributesMessageSchema,
    DescribeAccountAttributesResponse: DescribeAccountAttributesResponseSchema,
    Long: LongSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101DescribeaccountattributesModel.DescribeAccountAttributesHeaders,
    body: 'DescribeAccountAttributesMessage',
    response: { 200: 'DescribeAccountAttributesResponse' },
    detail: {
      tags: [],
      description:
        "<p>Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region.</p> <p>This command does not take any parameters.</p>",
      operationId: 'DescribeAccountAttributes',
    },
  })
