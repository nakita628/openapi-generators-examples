import { Elysia, t } from 'elysia'
import { ActionDescribepartnersModel } from './model'

export const actionDescribepartners = new Elysia()
  .get('/#Action=DescribePartners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepartnersModel.GET_DescribePartnersQuery,
    headers: ActionDescribepartnersModel.GET_DescribePartnersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about the partner integrations defined for a cluster.',
      operationId: 'GET_DescribePartners',
    },
  })
  .post('/#Action=DescribePartners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribepartnersModel.POST_DescribePartnersQuery,
    headers: ActionDescribepartnersModel.POST_DescribePartnersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about the partner integrations defined for a cluster.',
      operationId: 'POST_DescribePartners',
    },
  })
