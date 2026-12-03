import { Elysia, t } from 'elysia'
import { ActionDeletelaunchtemplateModel } from './model'

export const actionDeletelaunchtemplate = new Elysia()
  .get('/#Action=DeleteLaunchTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelaunchtemplateModel.GET_DeleteLaunchTemplateQuery,
    headers: ActionDeletelaunchtemplateModel.GET_DeleteLaunchTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a launch template. Deleting a launch template deletes all of its versions.',
      operationId: 'GET_DeleteLaunchTemplate',
    },
  })
  .post('/#Action=DeleteLaunchTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelaunchtemplateModel.POST_DeleteLaunchTemplateQuery,
    headers: ActionDeletelaunchtemplateModel.POST_DeleteLaunchTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a launch template. Deleting a launch template deletes all of its versions.',
      operationId: 'POST_DeleteLaunchTemplate',
    },
  })
