import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeorderabledbinstanceoptionsModel } from './model'

export const actionDescribeorderabledbinstanceoptions = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeOrderableDBInstanceOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeorderabledbinstanceoptionsModel.GET_DescribeOrderableDBInstanceOptionsQuery,
    headers:
      ActionDescribeorderabledbinstanceoptionsModel.GET_DescribeOrderableDBInstanceOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
      operationId: 'GET_DescribeOrderableDBInstanceOptions',
    },
  })
  .post('/#Action=DescribeOrderableDBInstanceOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeorderabledbinstanceoptionsModel.POST_DescribeOrderableDBInstanceOptionsQuery,
    headers:
      ActionDescribeorderabledbinstanceoptionsModel.POST_DescribeOrderableDBInstanceOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
      operationId: 'POST_DescribeOrderableDBInstanceOptions',
    },
  })
