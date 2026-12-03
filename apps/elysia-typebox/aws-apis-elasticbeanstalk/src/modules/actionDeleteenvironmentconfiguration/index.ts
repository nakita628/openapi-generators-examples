import { Elysia, t } from 'elysia'
import { ActionDeleteenvironmentconfigurationModel } from './model'

export const actionDeleteenvironmentconfiguration = new Elysia()
  .get('/#Action=DeleteEnvironmentConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteenvironmentconfigurationModel.GET_DeleteEnvironmentConfigurationQuery,
    headers: ActionDeleteenvironmentconfigurationModel.GET_DeleteEnvironmentConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>',
      operationId: 'GET_DeleteEnvironmentConfiguration',
    },
  })
  .post('/#Action=DeleteEnvironmentConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteenvironmentconfigurationModel.POST_DeleteEnvironmentConfigurationQuery,
    headers: ActionDeleteenvironmentconfigurationModel.POST_DeleteEnvironmentConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>',
      operationId: 'POST_DeleteEnvironmentConfiguration',
    },
  })
