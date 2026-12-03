import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetcoippoolusageModel } from './model'

export const actionGetcoippoolusage = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetCoipPoolUsage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcoippoolusageModel.GET_GetCoipPoolUsageQuery,
    headers: ActionGetcoippoolusageModel.GET_GetCoipPoolUsageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the allocations from the specified customer-owned address pool.',
      operationId: 'GET_GetCoipPoolUsage',
    },
  })
  .post('/#Action=GetCoipPoolUsage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcoippoolusageModel.POST_GetCoipPoolUsageQuery,
    headers: ActionGetcoippoolusageModel.POST_GetCoipPoolUsageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the allocations from the specified customer-owned address pool.',
      operationId: 'POST_GetCoipPoolUsage',
    },
  })
