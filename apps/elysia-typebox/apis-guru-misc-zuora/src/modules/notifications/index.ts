import { Elysia, t } from 'elysia'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .get('/notifications/email-templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.GET_Query_Email_TemplatesQuery,
    headers: NotificationsModel.GET_Query_Email_TemplatesHeaders,
    response: { 200: t.Void(), 404: t.Void(), 405: t.Void(), 415: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'List email templates',
      description:
        'Queries email templates.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
      operationId: 'GET_Query_Email_Templates',
    },
  })
  .post('/notifications/email-templates', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: NotificationsModel.POST_Create_Email_TemplateHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Create an email template',
      description:
        'Creates an email template.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
      operationId: 'POST_Create_Email_Template',
    },
  })
  .get('/notifications/email-templates/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GET_Get_Email_TemplateParams,
    headers: NotificationsModel.GET_Get_Email_TemplateHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve an email template',
      description:
        'Queries the email template of the specified ID.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
      operationId: 'GET_Get_Email_Template',
    },
  })
  .put('/notifications/email-templates/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.PUT_Update_Email_TemplateParams,
    headers: NotificationsModel.PUT_Update_Email_TemplateHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Update an email template',
      description:
        'Updates an email template.\n\n**Note**: This operation is only applicable to email templates for custom events.\n',
      operationId: 'PUT_Update_Email_Template',
    },
  })
  .delete('/notifications/email-templates/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.DELETE_Delete_Email_TemplateParams,
    headers: NotificationsModel.DELETE_Delete_Email_TemplateHeaders,
    response: {
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete an email template',
      description:
        'Deletes an email template.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      operationId: 'DELETE_Delete_Email_Template',
    },
  })
  .delete('/notifications/history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.DELETE_Delete_Notification_History_For_AccountQuery,
    headers: NotificationsModel.DELETE_Delete_Notification_History_For_AccountHeaders,
    response: { 202: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete notification histories for an account',
      description:
        'Delete all notification histories for the given account. All email and callout notifications for this account will be deleted upon successful operation.\n\n**Note**: This operation is only available if you have the Notification and the Configurable Event features enabled.\n',
      operationId: 'DELETE_Delete_Notification_History_For_Account',
    },
  })
  .get('/notifications/history/tasks/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GET_Get_Notification_History_Deletion_TaskParams,
    headers: NotificationsModel.GET_Get_Notification_History_Deletion_TaskHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve a notification history deletion task',
      description:
        'Get the notification history deletion task by ID.\n\n**Note**: This operation is only available if you have the Notification and the Configurable Event features enabled.\n',
      operationId: 'GET_Get_Notification_History_Deletion_Task',
    },
  })
  .get('/notifications/notification-definitions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.GET_Query_Notification_DefinitionsQuery,
    headers: NotificationsModel.GET_Query_Notification_DefinitionsHeaders,
    response: { 200: t.Void(), 404: t.Void(), 405: t.Void(), 415: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'List notification definitions',
      description:
        'Queries notification definitions with the specified filters.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      operationId: 'GET_Query_Notification_Definitions',
    },
  })
  .post('/notifications/notification-definitions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: NotificationsModel.POST_Create_Notification_DefinitionHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Create a notification definition',
      description:
        'Creates a notification definition. If a filter rule is specified, it will be evaluated to\nsee if the notification definition is qualified to handle the incoming events \nduring runtime. If the notification is qualified, it will send the email and\ninvoke the callout if it has an email template or a callout. See a step-by-step guide for\n[creating a custom notification](https://www.zuora.com/developer/api-guides/#Callout-to-external-system-for-provisioning-or-entitlements)\nin [Zuora API Guides](https://www.zuora.com/developer/api-guides/).\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      operationId: 'POST_Create_Notification_Definition',
    },
  })
  .get('/notifications/notification-definitions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GET_Get_Notification_DefinitionParams,
    headers: NotificationsModel.GET_Get_Notification_DefinitionHeaders,
    response: { 200: t.Void(), 404: t.Void(), 405: t.Void(), 415: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve a notification definition',
      description:
        'Queries the notification definition of the given ID.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      operationId: 'GET_Get_Notification_Definition',
    },
  })
  .put('/notifications/notification-definitions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.PUT_Update_Notification_DefinitionParams,
    headers: NotificationsModel.PUT_Update_Notification_DefinitionHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a notification definition',
      description:
        'Updates a notification definition.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      operationId: 'PUT_Update_Notification_Definition',
    },
  })
  .delete('/notifications/notification-definitions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.DELETE_Delete_Notification_DefinitionParams,
    headers: NotificationsModel.DELETE_Delete_Notification_DefinitionHeaders,
    response: {
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a notification definition',
      description:
        'Deletes a notification definition.\n\n**Note**: This operation is only applicable to notifications for custom events.\n',
      operationId: 'DELETE_Delete_Notification_Definition',
    },
  })
