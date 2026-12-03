import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedblogfilesModel } from './model'

export const actionDescribedblogfiles = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBLogFiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedblogfilesModel.GET_DescribeDBLogFilesQuery,
    headers: ActionDescribedblogfilesModel.GET_DescribeDBLogFilesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of DB log files for the DB instance.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'GET_DescribeDBLogFiles',
    },
  })
  .post('/#Action=DescribeDBLogFiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedblogfilesModel.POST_DescribeDBLogFilesQuery,
    headers: ActionDescribedblogfilesModel.POST_DescribeDBLogFilesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of DB log files for the DB instance.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'POST_DescribeDBLogFiles',
    },
  })
