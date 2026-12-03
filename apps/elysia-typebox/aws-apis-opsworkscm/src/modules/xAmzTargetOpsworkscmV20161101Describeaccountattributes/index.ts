import { Elysia } from 'elysia'
import {
  AccountAttributeSchema,
  AccountAttributesSchema,
  DescribeAccountAttributesRequestSchema,
  DescribeAccountAttributesResponseSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DescribeaccountattributesModel } from './model'

export const xAmzTargetOpsworkscmV20161101Describeaccountattributes = new Elysia()
  .model({
    AccountAttribute: AccountAttributeSchema,
    AccountAttributes: AccountAttributesSchema,
    DescribeAccountAttributesRequest: DescribeAccountAttributesRequestSchema,
    DescribeAccountAttributesResponse: DescribeAccountAttributesResponseSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworkscmV20161101DescribeaccountattributesModel.DescribeAccountAttributesHeaders,
      body: 'DescribeAccountAttributesRequest',
      response: { 200: 'DescribeAccountAttributesResponse' },
      detail: {
        tags: [],
        description:
          '<p> Describes your OpsWorks-CM account attributes. </p> <p> This operation is synchronous. </p>',
        operationId: 'DescribeAccountAttributes',
      },
    },
  )
