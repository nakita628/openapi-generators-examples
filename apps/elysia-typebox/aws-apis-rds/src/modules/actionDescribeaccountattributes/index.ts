import { Elysia, t } from 'elysia'
import { ActionDescribeaccountattributesModel } from './model'

export const actionDescribeaccountattributes = new Elysia()
  .get('/#Action=DescribeAccountAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountattributesModel.GET_DescribeAccountAttributesQuery,
    headers: ActionDescribeaccountattributesModel.GET_DescribeAccountAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value.</p> <p>This command doesn't take any parameters.</p>",
      operationId: 'GET_DescribeAccountAttributes',
    },
  })
  .post('/#Action=DescribeAccountAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountattributesModel.POST_DescribeAccountAttributesQuery,
    headers: ActionDescribeaccountattributesModel.POST_DescribeAccountAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value.</p> <p>This command doesn't take any parameters.</p>",
      operationId: 'POST_DescribeAccountAttributes',
    },
  })
