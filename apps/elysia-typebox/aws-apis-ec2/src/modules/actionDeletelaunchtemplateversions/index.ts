import { Elysia, t } from 'elysia'
import { ActionDeletelaunchtemplateversionsModel } from './model'

export const actionDeletelaunchtemplateversions = new Elysia()
  .get('/#Action=DeleteLaunchTemplateVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelaunchtemplateversionsModel.GET_DeleteLaunchTemplateVersionsQuery,
    headers: ActionDeletelaunchtemplateversionsModel.GET_DeleteLaunchTemplateVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes one or more versions of a launch template. You cannot delete the default version of a launch template; you must first assign a different version as the default. If the default version is the only version for the launch template, you must delete the entire launch template using <a>DeleteLaunchTemplate</a>.',
      operationId: 'GET_DeleteLaunchTemplateVersions',
    },
  })
  .post('/#Action=DeleteLaunchTemplateVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelaunchtemplateversionsModel.POST_DeleteLaunchTemplateVersionsQuery,
    headers: ActionDeletelaunchtemplateversionsModel.POST_DeleteLaunchTemplateVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes one or more versions of a launch template. You cannot delete the default version of a launch template; you must first assign a different version as the default. If the default version is the only version for the launch template, you must delete the entire launch template using <a>DeleteLaunchTemplate</a>.',
      operationId: 'POST_DeleteLaunchTemplateVersions',
    },
  })
