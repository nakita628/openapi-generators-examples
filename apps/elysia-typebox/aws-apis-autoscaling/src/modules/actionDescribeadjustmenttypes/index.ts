import { Elysia, t } from 'elysia'
import { ActionDescribeadjustmenttypesModel } from './model'

export const actionDescribeadjustmenttypes = new Elysia()
  .get('/#Action=DescribeAdjustmentTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeadjustmenttypesModel.GET_DescribeAdjustmentTypesQuery,
    headers: ActionDescribeadjustmenttypesModel.GET_DescribeAdjustmentTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the available adjustment types for step scaling and simple scaling policies.</p> <p>The following adjustment types are supported:</p> <ul> <li> <p> <code>ChangeInCapacity</code> </p> </li> <li> <p> <code>ExactCapacity</code> </p> </li> <li> <p> <code>PercentChangeInCapacity</code> </p> </li> </ul>',
      operationId: 'GET_DescribeAdjustmentTypes',
    },
  })
  .post('/#Action=DescribeAdjustmentTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeadjustmenttypesModel.POST_DescribeAdjustmentTypesQuery,
    headers: ActionDescribeadjustmenttypesModel.POST_DescribeAdjustmentTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the available adjustment types for step scaling and simple scaling policies.</p> <p>The following adjustment types are supported:</p> <ul> <li> <p> <code>ChangeInCapacity</code> </p> </li> <li> <p> <code>ExactCapacity</code> </p> </li> <li> <p> <code>PercentChangeInCapacity</code> </p> </li> </ul>',
      operationId: 'POST_DescribeAdjustmentTypes',
    },
  })
