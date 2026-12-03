import { Elysia } from 'elysia'
import { ActionModel } from './model'

export const action = new Elysia()
  .get('/action/:actionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionModel.getActionByActionIdParams,
    response: {
      200: ActionModel.getActionByActionIdResponse200,
      404: ActionModel.getActionByActionIdResponse404,
      500: ActionModel.getActionByActionIdResponse500,
    },
    detail: {
      tags: [],
      summary: 'Get action result (deprecated)',
      description:
        'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
      operationId: 'getActionByActionId',
    },
  })
  .post('/action/trigger', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ActionModel.postActionTriggerHeaders,
    body: ActionModel.postActionTriggerBody,
    response: {
      200: ActionModel.postActionTriggerResponse200,
      400: ActionModel.postActionTriggerResponse400,
      424: ActionModel.postActionTriggerResponse424,
      500: ActionModel.postActionTriggerResponse500,
    },
    detail: {
      tags: [],
      summary: 'Trigger an action (deprecated)',
      description:
        'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
      operationId: 'postActionTrigger',
    },
  })
