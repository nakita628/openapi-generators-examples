import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelaunchtemplatesModel } from './model'

export const actionDescribelaunchtemplates = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLaunchTemplates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelaunchtemplatesModel.GET_DescribeLaunchTemplatesQuery,
    headers: ActionDescribelaunchtemplatesModel.GET_DescribeLaunchTemplatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more launch templates.',
      operationId: 'GET_DescribeLaunchTemplates',
    },
  })
  .post('/#Action=DescribeLaunchTemplates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelaunchtemplatesModel.POST_DescribeLaunchTemplatesQuery,
    headers: ActionDescribelaunchtemplatesModel.POST_DescribeLaunchTemplatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more launch templates.',
      operationId: 'POST_DescribeLaunchTemplates',
    },
  })
