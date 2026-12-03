import { Elysia } from 'elysia'
import {
  AccessModeSchema,
  EmptyResponseSchema,
  NotificationSchema,
  NotificationAttributesSchema,
  NotificationCollectionResponseSchema,
  NotificationRecipientSchema,
  NotificationResponseSchema,
  ResourceSchema,
  ResourceAttributesSchema,
  ShareSchema,
  ShareAttributesSchema,
  ShareMessageSchema,
  ShareRecipientSchema,
  UserSchema,
  UserAttributesSchema,
  UserPermissionsSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    AccessMode: AccessModeSchema,
    EmptyResponse: EmptyResponseSchema,
    Notification: NotificationSchema,
    NotificationAttributes: NotificationAttributesSchema,
    NotificationCollectionResponse: NotificationCollectionResponseSchema,
    NotificationRecipient: NotificationRecipientSchema,
    NotificationResponse: NotificationResponseSchema,
    Resource: ResourceSchema,
    ResourceAttributes: ResourceAttributesSchema,
    Share: ShareSchema,
    ShareAttributes: ShareAttributesSchema,
    ShareMessage: ShareMessageSchema,
    ShareRecipient: ShareRecipientSchema,
    User: UserSchema,
    UserAttributes: UserAttributesSchema,
    UserPermissions: UserPermissionsSchema,
  })
  .get('/notifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.listNotificationsQuery,
    headers: NotificationsModel.listNotificationsHeaders,
    response: { 200: 'NotificationCollectionResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Get a list of notifications',
      description:
        'Get a list of all the [notifications](/docs/account/06-notifications) you have access to. You can use sorting and filtering to limit the returned list.\n\n**Notes:**\n  - Authenticated user should have [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions)',
      operationId: 'listNotifications',
    },
  })
  .post('/notifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: NotificationsModel.addNotificationHeaders,
    body: NotificationsModel.addNotificationBody,
    response: { 201: 'NotificationResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Create a new notification',
      description:
        'Create a new notification for a [resource](#section/Identifying-Resources) in your account. Notifications can be sent via email or webhook;\n\n- To enable email, pass an array of email addresses to the `recipients` parameter of this call. \n- To enable webhooks, setup the webhook callback URL in your account settings via [PATCH /account](#operation/updateAccount). \n\n**Notes:**\n  - Authenticated user should have [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions)\n',
      operationId: 'addNotification',
    },
  })
  .get('/notifications/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationByIdParams,
    query: NotificationsModel.getNotificationByIdQuery,
    headers: NotificationsModel.getNotificationByIdHeaders,
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Get notification details',
      description:
        "Get the details for a notification with a specific ID number. You'll be able to review its path, triggers and who's getting the notification. \n\n**Notes**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to view the detail for a notification.\n- You can only retrieve notifications owned by your user account.",
      operationId: 'getNotificationById',
    },
  })
  .delete('/notifications/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.deleteNotificationByIdParams,
    headers: NotificationsModel.deleteNotificationByIdHeaders,
    response: { 200: 'EmptyResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a notification',
      description:
        'Deletes a notification. Note that deleting a notification _only_ deletes the notification &ndash; it does not delete any underlying files or folders.\n\n**Notes:**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to update a notification.\n- You can only delete notifications owned by your user account.',
      operationId: 'deleteNotificationById',
    },
  })
  .patch('/notifications/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.updateNotificationByIdParams,
    headers: NotificationsModel.updateNotificationByIdHeaders,
    body: NotificationsModel.updateNotificationByIdBody,
    response: { 200: 'NotificationResponse' },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a notification',
      description:
        'Update an existing notification. You can add additional emails or change the action or users that cause a notification to trigger. \n\nWhen updating recipient emails, make sure your `recipients` parameter contains the full list of people who should be included on the notification. If you resend the list without an existing recipient, they will be deleted from the notification emails. \n\n**Notes:**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to update a notification.\n- You can only change notifications owned by your user account.',
      operationId: 'updateNotificationById',
    },
  })
