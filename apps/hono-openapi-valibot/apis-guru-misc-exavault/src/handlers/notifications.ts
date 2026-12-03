import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  NotificationCollectionResponseSchema,
  NotificationResponseSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    describeRoute({
      description:
        'Get a list of all the [notifications](/docs/account/06-notifications) you have access to. You can use sorting and filtering to limit the returned list.\n\n**Notes:**\n  - Authenticated user should have [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions)',
      operationId: 'listNotifications',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      action: 'all',
                      created: '2020-07-29T09:53:17-07:00',
                      message: null,
                      modified: '2020-07-29T09:53:17-07:00',
                      name: '/Test',
                      path: '/Test',
                      readableDescription:
                        "anybody uploads to, downloads from or deletes from '/Test'",
                      readableDescriptionWithoutPath:
                        'anybody uploads to or downloads from this folder',
                      recipientEmails: ['exavault@example.com'],
                      recipients: [
                        {
                          created: '2020-07-29T19:51:21-07:00',
                          email: 'exavault@example.com',
                          id: null,
                          modified: '2020-07-29T19:51:21-07:00',
                          notificationId: null,
                        },
                      ],
                      sendEmail: true,
                      type: 'folder',
                      usernames: ['exavaultuser'],
                    },
                    id: 1117,
                    relationships: {
                      ownerUser: { data: { id: 124437, type: 'user' } },
                      resource: { data: { id: 2554051, type: 'resource' } },
                    },
                    type: 'notification',
                  },
                ],
                included: [],
                responseStatus: 200,
                returnedResults: 1,
                totalResults: 1,
              },
              schema: resolver(NotificationCollectionResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get a list of notifications',
      tags: ['Notifications'],
    }),
    validator(
      'query',
      v.object({
        type: v.optional(
          v.picklist([
            'file',
            'folder',
            'shared_folder',
            'send_receipt',
            'share_receipt',
            'file_drop',
          ]),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        include: v.optional(v.picklist(['resource', 'share', 'user'])),
        action: v.optional(
          v.pipe(
            v.picklist(['connect', 'download', 'upload', 'delete', 'all']),
            v.metadata({ examples: ['all'] }),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    describeRoute({
      description:
        'Create a new notification for a [resource](#section/Identifying-Resources) in your account. Notifications can be sent via email or webhook;\n\n- To enable email, pass an array of email addresses to the `recipients` parameter of this call. \n- To enable webhooks, setup the webhook callback URL in your account settings via [PATCH /account](#operation/updateAccount). \n\n**Notes:**\n  - Authenticated user should have [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions)\n',
      operationId: 'addNotification',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    action: 'upload',
                    created: '2020-07-29T20:15:09-07:00',
                    message: null,
                    modified: '2020-07-29T20:15:09-07:00',
                    name: '/Test',
                    path: '/Test',
                    readableDescription: "anybody uploads to '/Test'",
                    readableDescriptionWithoutPath: 'anybody uploads to this folder',
                    recipients: [
                      {
                        created: '2020-07-29T20:15:09-07:00',
                        email: 'exavault@example.com',
                        id: 81,
                        modified: '2020-07-29T20:15:09-07:00',
                        notificationId: 1143,
                      },
                      {
                        created: '2020-07-29T20:15:09-07:00',
                        email: 'exavault@example.com',
                        id: 83,
                        modified: '2020-07-29T20:15:09-07:00',
                        notificationId: 1143,
                      },
                    ],
                    sendEmail: false,
                    type: 'folder',
                    usernames: ['exavaultuser'],
                  },
                  id: 1143,
                  relationships: {
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    resource: { data: { id: 2554051, type: 'resource' } },
                  },
                  type: 'notification',
                },
                responseStatus: 201,
              },
              schema: resolver(NotificationResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Create a new notification',
      tags: ['Notifications'],
    }),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    validator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['upload', 'download', 'delete', 'all']),
          v.description(
            'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
          ),
          v.metadata({ examples: ['upload'] }),
        ),
        message: v.optional(
          v.pipe(v.string(), v.description('Custom message to include in notification emails.')),
        ),
        recipients: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
            ),
            v.metadata({ examples: [['myemail@example.com']] }),
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description(
            'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
          ),
        ),
        sendEmail: v.pipe(
          v.boolean(),
          v.description(
            'Set to true if the user should be notified by email when the notification is triggered.',
          ),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(
          v.picklist(['file', 'folder']),
          v.description(
            "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
          ),
          v.metadata({ examples: ['file'] }),
        ),
        usernames: v.pipe(
          v.array(v.string()),
          v.description(
            "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    describeRoute({
      description:
        "Get the details for a notification with a specific ID number. You'll be able to review its path, triggers and who's getting the notification. \n\n**Notes**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to view the detail for a notification.\n- You can only retrieve notifications owned by your user account.",
      operationId: 'getNotificationById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    action: 'upload',
                    created: '2020-07-29T20:15:09-07:00',
                    message: null,
                    modified: '2020-07-29T20:15:09-07:00',
                    name: '/Test',
                    path: '/Test',
                    readableDescription: "anybody uploads to '/Test'",
                    readableDescriptionWithoutPath: 'anybody uploads to this folder',
                    recipients: [
                      {
                        created: '2020-07-29T20:15:09-07:00',
                        email: 'exavault@example.com',
                        id: 81,
                        modified: '2020-07-29T20:15:09-07:00',
                        notificationId: 1143,
                      },
                      {
                        created: '2020-07-29T20:15:09-07:00',
                        email: 'exavault+1@example.com',
                        id: 83,
                        modified: '2020-07-29T20:15:09-07:00',
                        notificationId: 1143,
                      },
                    ],
                    sendEmail: false,
                    type: 'folder',
                    usernames: ['exavaultuser'],
                  },
                  id: 1143,
                  relationships: {
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    resource: { data: { id: 2554051, type: 'resource' } },
                  },
                  type: 'notification',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(NotificationResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get notification details',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ include: v.string() }))),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    describeRoute({
      description:
        'Deletes a notification. Note that deleting a notification _only_ deletes the notification &ndash; it does not delete any underlying files or folders.\n\n**Notes:**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to update a notification.\n- You can only delete notifications owned by your user account.',
      operationId: 'deleteNotificationById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptyResponseSchema) } },
          description: 'Successful Operation',
        },
      },
      summary: 'Delete a notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/:id',
    describeRoute({
      description:
        'Update an existing notification. You can add additional emails or change the action or users that cause a notification to trigger. \n\nWhen updating recipient emails, make sure your `recipients` parameter contains the full list of people who should be included on the notification. If you resend the list without an existing recipient, they will be deleted from the notification emails. \n\n**Notes:**\n\n- You need to have the [notifications permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to update a notification.\n- You can only change notifications owned by your user account.',
      operationId: 'updateNotificationById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    action: 'all',
                    created: '2020-07-29T20:15:09-07:00',
                    message: null,
                    modified: '2020-07-29T20:15:09-07:00',
                    name: '/Test',
                    path: '/Test',
                    readableDescription:
                      "anybody uploads to, downloads from or deletes from '/Test'",
                    readableDescriptionWithoutPath:
                      'anybody uploads to or downloads from this folder',
                    recipients: [
                      {
                        created: '2020-07-30T06:01:09-07:00',
                        email: 'exavault@example.com',
                        id: 85,
                        modified: '2020-07-30T06:01:09-07:00',
                        notificationId: 1143,
                      },
                      {
                        created: '2020-07-30T06:01:09-07:00',
                        email: 'exavault+1@example.com',
                        id: 87,
                        modified: '2020-07-30T06:01:09-07:00',
                        notificationId: 1143,
                      },
                    ],
                    sendEmail: false,
                    type: 'folder',
                    usernames: ['exavalutuser'],
                  },
                  id: 1143,
                  relationships: {
                    ownerUser: { data: { id: 124437, type: 'user' } },
                    resource: { data: { id: 2554051, type: 'resource' } },
                  },
                  type: 'notification',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(NotificationResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Update a notification',
      tags: ['Notifications'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['upload', 'download', 'delete', 'all']),
            v.description(
              'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            ),
            v.metadata({ examples: ['all'] }),
          ),
          message: v.pipe(
            v.string(),
            v.description(
              'Custom message to insert into the notification emails, along with the matching activity.',
            ),
          ),
          recipients: v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
            ),
            v.metadata({ examples: [['myemail@example.com']] }),
          ),
          sendEmail: v.pipe(
            v.boolean(),
            v.description(
              'Whether an email should be sent to the recipients when matching activity happens.',
            ),
            v.metadata({ examples: [true] }),
          ),
          usernames: v.pipe(
            v.array(v.string()),
            v.description(
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
            ),
            v.metadata({ examples: [['notice_user_all']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
