import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelaunchtemplateversionsModel } from './model'

export const actionDescribelaunchtemplateversions = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLaunchTemplateVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelaunchtemplateversionsModel.GET_DescribeLaunchTemplateVersionsQuery,
    headers: ActionDescribelaunchtemplateversionsModel.GET_DescribeLaunchTemplateVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account.',
      operationId: 'GET_DescribeLaunchTemplateVersions',
    },
  })
  .post('/#Action=DescribeLaunchTemplateVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelaunchtemplateversionsModel.POST_DescribeLaunchTemplateVersionsQuery,
    headers: ActionDescribelaunchtemplateversionsModel.POST_DescribeLaunchTemplateVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account.',
      operationId: 'POST_DescribeLaunchTemplateVersions',
    },
  })
