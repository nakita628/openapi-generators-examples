import { Elysia, t } from 'elysia'
import { ActionDeletelaunchconfigurationModel } from './model'

export const actionDeletelaunchconfiguration = new Elysia()
  .get('/#Action=DeleteLaunchConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelaunchconfigurationModel.GET_DeleteLaunchConfigurationQuery,
    headers: ActionDeletelaunchconfigurationModel.GET_DeleteLaunchConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified launch configuration.</p> <p>The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.</p>',
      operationId: 'GET_DeleteLaunchConfiguration',
    },
  })
  .post('/#Action=DeleteLaunchConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletelaunchconfigurationModel.POST_DeleteLaunchConfigurationQuery,
    headers: ActionDeletelaunchconfigurationModel.POST_DeleteLaunchConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified launch configuration.</p> <p>The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.</p>',
      operationId: 'POST_DeleteLaunchConfiguration',
    },
  })
