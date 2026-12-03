import { Elysia, t } from 'elysia'
import { ActionEnableloggingModel } from './model'

export const actionEnablelogging = new Elysia()
  .get('/#Action=EnableLogging', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableloggingModel.GET_EnableLoggingQuery,
    headers: ActionEnableloggingModel.GET_EnableLoggingHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      operationId: 'GET_EnableLogging',
    },
  })
  .post('/#Action=EnableLogging', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableloggingModel.POST_EnableLoggingQuery,
    headers: ActionEnableloggingModel.POST_EnableLoggingHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      operationId: 'POST_EnableLogging',
    },
  })
