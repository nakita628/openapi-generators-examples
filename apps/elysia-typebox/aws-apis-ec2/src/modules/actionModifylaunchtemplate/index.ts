import { Elysia, t } from 'elysia'
import { ActionModifylaunchtemplateModel } from './model'

export const actionModifylaunchtemplate = new Elysia()
  .get('/#Action=ModifyLaunchTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifylaunchtemplateModel.GET_ModifyLaunchTemplateQuery,
    headers: ActionModifylaunchtemplateModel.GET_ModifyLaunchTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified.',
      operationId: 'GET_ModifyLaunchTemplate',
    },
  })
  .post('/#Action=ModifyLaunchTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifylaunchtemplateModel.POST_ModifyLaunchTemplateQuery,
    headers: ActionModifylaunchtemplateModel.POST_ModifyLaunchTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified.',
      operationId: 'POST_ModifyLaunchTemplate',
    },
  })
