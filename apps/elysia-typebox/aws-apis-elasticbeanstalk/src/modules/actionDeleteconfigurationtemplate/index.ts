import { Elysia, t } from 'elysia'
import { ActionDeleteconfigurationtemplateModel } from './model'

export const actionDeleteconfigurationtemplate = new Elysia()
  .get('/#Action=DeleteConfigurationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteconfigurationtemplateModel.GET_DeleteConfigurationTemplateQuery,
    headers: ActionDeleteconfigurationtemplateModel.GET_DeleteConfigurationTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
      operationId: 'GET_DeleteConfigurationTemplate',
    },
  })
  .post('/#Action=DeleteConfigurationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteconfigurationtemplateModel.POST_DeleteConfigurationTemplateQuery,
    headers: ActionDeleteconfigurationtemplateModel.POST_DeleteConfigurationTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
      operationId: 'POST_DeleteConfigurationTemplate',
    },
  })
