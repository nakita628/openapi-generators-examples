import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  ContactMethodSchema,
  ContactMethodReferenceSchema,
  CursorPaginationSchema,
  EmailContactMethodSchema,
  HandoffNotificationRuleSchema,
  LicenseReferenceSchema,
  NotificationRuleSchema,
  NotificationRuleReferenceSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  OAuthDelegationSchema,
  PaginationSchema,
  PhoneContactMethodSchema,
  PushContactMethodSchema,
  PushContactMethodSoundSchema,
  ReferenceSchema,
  StatusUpdateNotificationRuleSchema,
  TeamReferenceSchema,
  UserSchema,
  UserOAuthDelegationsSchema,
  UserSessionSchema,
  WhatsAppContactMethodSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    ContactMethod: ContactMethodSchema,
    ContactMethodReference: ContactMethodReferenceSchema,
    CursorPagination: CursorPaginationSchema,
    EmailContactMethod: EmailContactMethodSchema,
    HandoffNotificationRule: HandoffNotificationRuleSchema,
    LicenseReference: LicenseReferenceSchema,
    NotificationRule: NotificationRuleSchema,
    NotificationRuleReference: NotificationRuleReferenceSchema,
    NotificationSubscribable: NotificationSubscribableSchema,
    NotificationSubscription: NotificationSubscriptionSchema,
    NotificationSubscriptionWithContext: NotificationSubscriptionWithContextSchema,
    OAuthDelegation: OAuthDelegationSchema,
    Pagination: PaginationSchema,
    PhoneContactMethod: PhoneContactMethodSchema,
    PushContactMethod: PushContactMethodSchema,
    PushContactMethodSound: PushContactMethodSoundSchema,
    Reference: ReferenceSchema,
    StatusUpdateNotificationRule: StatusUpdateNotificationRuleSchema,
    TeamReference: TeamReferenceSchema,
    User: UserSchema,
    UserOAuthDelegations: UserOAuthDelegationsSchema,
    UserSession: UserSessionSchema,
    WhatsAppContactMethod: WhatsAppContactMethodSchema,
  })
  .get('/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.listUsersQuery,
    headers: UsersModel.listUsersHeaders,
    response: {
      200: UsersModel.listUsersResponse200,
      400: UsersModel.listUsersResponse400,
      401: UsersModel.listUsersResponse401,
      403: UsersModel.listUsersResponse403,
      429: UsersModel.listUsersResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      description:
        'List users of your PagerDuty account, optionally filtered by a search query.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      operationId: 'listUsers',
    },
  })
  .post('/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.createUserHeaders,
    body: UsersModel.createUserBody,
    response: {
      201: UsersModel.createUserResponse201,
      400: UsersModel.createUserResponse400,
      401: UsersModel.createUserResponse401,
      402: UsersModel.createUserResponse402,
      403: UsersModel.createUserResponse403,
      429: UsersModel.createUserResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a user',
      description:
        'Create a new user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      operationId: 'createUser',
    },
  })
  .get('/users/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    query: UsersModel.getUserQuery,
    headers: UsersModel.getUserHeaders,
    response: {
      200: UsersModel.getUserResponse200,
      400: UsersModel.getUserResponse400,
      401: UsersModel.getUserResponse401,
      403: UsersModel.getUserResponse403,
      404: UsersModel.getUserResponse404,
      429: UsersModel.getUserResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get a user',
      description:
        'Get details about an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      operationId: 'getUser',
    },
  })
  .put('/users/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    headers: UsersModel.updateUserHeaders,
    body: UsersModel.updateUserBody,
    response: {
      200: UsersModel.updateUserResponse200,
      400: UsersModel.updateUserResponse400,
      401: UsersModel.updateUserResponse401,
      402: UsersModel.updateUserResponse402,
      403: UsersModel.updateUserResponse403,
      404: UsersModel.updateUserResponse404,
      429: UsersModel.updateUserResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Update an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      operationId: 'updateUser',
    },
  })
  .delete('/users/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserParams,
    headers: UsersModel.deleteUserHeaders,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUserResponse401,
      403: UsersModel.deleteUserResponse403,
      404: UsersModel.deleteUserResponse404,
      429: UsersModel.deleteUserResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Remove an existing user.\n\nReturns 400 if the user has assigned incidents unless your [pricing plan](https://www.pagerduty.com/pricing) has the `offboarding` feature and the account is [configured](https://support.pagerduty.com/docs/offboarding#section-additional-configurations) appropriately.\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the api call return.\n\n[*Learn more about `offboarding` feature*](https://support.pagerduty.com/docs/offboarding).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      operationId: 'deleteUser',
    },
  })
  .get('/users/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.listUsersAuditRecordsParams,
    query: UsersModel.listUsersAuditRecordsQuery,
    headers: UsersModel.listUsersAuditRecordsHeaders,
    response: {
      200: 'AuditRecordResponseSchema',
      400: UsersModel.listUsersAuditRecordsResponse400,
      401: UsersModel.listUsersAuditRecordsResponse401,
      402: UsersModel.listUsersAuditRecordsResponse402,
      403: UsersModel.listUsersAuditRecordsResponse403,
      404: UsersModel.listUsersAuditRecordsResponse404,
      429: UsersModel.listUsersAuditRecordsResponse429,
      500: UsersModel.listUsersAuditRecordsResponse500,
    },
    detail: {
      tags: ['Users'],
      summary: 'List audit records for a user',
      description:
        'The response will include audit records with changes that are made to the identified user not changes made by the identified user.\n\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listUsersAuditRecords',
    },
  })
  .get('/users/:id/contact_methods', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserContactMethodsParams,
    headers: UsersModel.getUserContactMethodsHeaders,
    response: {
      200: UsersModel.getUserContactMethodsResponse200,
      400: UsersModel.getUserContactMethodsResponse400,
      401: UsersModel.getUserContactMethodsResponse401,
      403: UsersModel.getUserContactMethodsResponse403,
      429: UsersModel.getUserContactMethodsResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "List a user's contact methods",
      description:
        'List contact methods of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
      operationId: 'getUserContactMethods',
    },
  })
  .post('/users/:id/contact_methods', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.createUserContactMethodParams,
    headers: UsersModel.createUserContactMethodHeaders,
    body: UsersModel.createUserContactMethodBody,
    response: {
      201: UsersModel.createUserContactMethodResponse201,
      400: UsersModel.createUserContactMethodResponse400,
      401: UsersModel.createUserContactMethodResponse401,
      403: UsersModel.createUserContactMethodResponse403,
      429: UsersModel.createUserContactMethodResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a user contact method',
      description:
        'Create a new contact method for the User.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
      operationId: 'createUserContactMethod',
    },
  })
  .get('/users/:id/contact_methods/:contact_method_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserContactMethodParams,
    headers: UsersModel.getUserContactMethodHeaders,
    response: {
      200: UsersModel.getUserContactMethodResponse200,
      400: UsersModel.getUserContactMethodResponse400,
      401: UsersModel.getUserContactMethodResponse401,
      403: UsersModel.getUserContactMethodResponse403,
      404: UsersModel.getUserContactMethodResponse404,
      429: UsersModel.getUserContactMethodResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Get a user's contact method",
      description:
        "Get details about a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
      operationId: 'getUserContactMethod',
    },
  })
  .put('/users/:id/contact_methods/:contact_method_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserContactMethodParams,
    headers: UsersModel.updateUserContactMethodHeaders,
    body: UsersModel.updateUserContactMethodBody,
    response: {
      200: UsersModel.updateUserContactMethodResponse200,
      400: UsersModel.updateUserContactMethodResponse400,
      401: UsersModel.updateUserContactMethodResponse401,
      403: UsersModel.updateUserContactMethodResponse403,
      404: UsersModel.updateUserContactMethodResponse404,
      429: UsersModel.updateUserContactMethodResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Update a user's contact method",
      description:
        "Update a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      operationId: 'updateUserContactMethod',
    },
  })
  .delete('/users/:id/contact_methods/:contact_method_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserContactMethodParams,
    headers: UsersModel.deleteUserContactMethodHeaders,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUserContactMethodResponse401,
      403: UsersModel.deleteUserContactMethodResponse403,
      404: UsersModel.deleteUserContactMethodResponse404,
      429: UsersModel.deleteUserContactMethodResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Delete a user's contact method",
      description:
        "Remove a user's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      operationId: 'deleteUserContactMethod',
    },
  })
  .get('/users/:id/oauth_delegations', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.listUserDelegationsParams,
    query: UsersModel.listUserDelegationsQuery,
    headers: UsersModel.listUserDelegationsHeaders,
    response: {
      200: 'UserOAuthDelegations',
      400: UsersModel.listUserDelegationsResponse400,
      401: UsersModel.listUserDelegationsResponse401,
      402: UsersModel.listUserDelegationsResponse402,
      403: UsersModel.listUserDelegationsResponse403,
      404: UsersModel.listUserDelegationsResponse404,
      429: UsersModel.listUserDelegationsResponse429,
      500: UsersModel.listUserDelegationsResponse500,
    },
    detail: {
      tags: ['Users'],
      summary: "List a user's delegations",
      description:
        'Get a list of OAuth delegations for a specific user.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      operationId: 'listUserDelegations',
    },
  })
  .get('/users/:id/oauth_delegations/:delegation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserDelegationParams,
    headers: UsersModel.getUserDelegationHeaders,
    response: {
      200: 'OAuthDelegation',
      400: UsersModel.getUserDelegationResponse400,
      401: UsersModel.getUserDelegationResponse401,
      403: UsersModel.getUserDelegationResponse403,
      404: UsersModel.getUserDelegationResponse404,
      429: UsersModel.getUserDelegationResponse429,
      500: UsersModel.getUserDelegationResponse500,
    },
    detail: {
      tags: ['Users'],
      summary: "Get a user's delegation",
      description:
        'Get details about a specific OAuth delegation.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions/{session_id}` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      operationId: 'getUserDelegation',
    },
  })
  .get('/users/:id/license', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserLicenseParams,
    headers: UsersModel.getUserLicenseHeaders,
    response: {
      200: UsersModel.getUserLicenseResponse200,
      401: UsersModel.getUserLicenseResponse401,
      403: UsersModel.getUserLicenseResponse403,
      404: UsersModel.getUserLicenseResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get the License allocated to a User',
      description:
        'Get the License allocated to a User\n\nScoped OAuth requires: `licenses.read`\n',
      operationId: 'getUserLicense',
    },
  })
  .get('/users/:id/notification_rules', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserNotificationRulesParams,
    query: UsersModel.getUserNotificationRulesQuery,
    headers: UsersModel.getUserNotificationRulesHeaders,
    response: {
      200: UsersModel.getUserNotificationRulesResponse200,
      400: UsersModel.getUserNotificationRulesResponse400,
      401: UsersModel.getUserNotificationRulesResponse401,
      403: UsersModel.getUserNotificationRulesResponse403,
      429: UsersModel.getUserNotificationRulesResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "List a user's notification rules",
      description:
        'List notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
      operationId: 'getUserNotificationRules',
    },
  })
  .post('/users/:id/notification_rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.createUserNotificationRuleParams,
    headers: UsersModel.createUserNotificationRuleHeaders,
    body: UsersModel.createUserNotificationRuleBody,
    response: {
      201: UsersModel.createUserNotificationRuleResponse201,
      400: UsersModel.createUserNotificationRuleResponse400,
      401: UsersModel.createUserNotificationRuleResponse401,
      402: UsersModel.createUserNotificationRuleResponse402,
      403: UsersModel.createUserNotificationRuleResponse403,
      429: UsersModel.createUserNotificationRuleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a user notification rule',
      description:
        'Create a new notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
      operationId: 'createUserNotificationRule',
    },
  })
  .get('/users/:id/notification_rules/:notification_rule_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserNotificationRuleParams,
    query: UsersModel.getUserNotificationRuleQuery,
    headers: UsersModel.getUserNotificationRuleHeaders,
    response: {
      200: UsersModel.getUserNotificationRuleResponse200,
      400: UsersModel.getUserNotificationRuleResponse400,
      401: UsersModel.getUserNotificationRuleResponse401,
      403: UsersModel.getUserNotificationRuleResponse403,
      404: UsersModel.getUserNotificationRuleResponse404,
      429: UsersModel.getUserNotificationRuleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Get a user's notification rule",
      description:
        "Get details about a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
      operationId: 'getUserNotificationRule',
    },
  })
  .put('/users/:id/notification_rules/:notification_rule_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserNotificationRuleParams,
    headers: UsersModel.updateUserNotificationRuleHeaders,
    body: UsersModel.updateUserNotificationRuleBody,
    response: {
      200: UsersModel.updateUserNotificationRuleResponse200,
      400: UsersModel.updateUserNotificationRuleResponse400,
      401: UsersModel.updateUserNotificationRuleResponse401,
      402: UsersModel.updateUserNotificationRuleResponse402,
      403: UsersModel.updateUserNotificationRuleResponse403,
      404: UsersModel.updateUserNotificationRuleResponse404,
      429: UsersModel.updateUserNotificationRuleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Update a user's notification rule",
      description:
        "Update a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      operationId: 'updateUserNotificationRule',
    },
  })
  .delete('/users/:id/notification_rules/:notification_rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserNotificationRuleParams,
    headers: UsersModel.deleteUserNotificationRuleHeaders,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUserNotificationRuleResponse401,
      403: UsersModel.deleteUserNotificationRuleResponse403,
      404: UsersModel.deleteUserNotificationRuleResponse404,
      429: UsersModel.deleteUserNotificationRuleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Delete a user's notification rule",
      description:
        "Remove a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      operationId: 'deleteUserNotificationRule',
    },
  })
  .get('/users/:id/notification_subscriptions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserNotificationSubscriptionsParams,
    headers: UsersModel.getUserNotificationSubscriptionsHeaders,
    response: {
      200: UsersModel.getUserNotificationSubscriptionsResponse200,
      400: UsersModel.getUserNotificationSubscriptionsResponse400,
      401: UsersModel.getUserNotificationSubscriptionsResponse401,
      403: UsersModel.getUserNotificationSubscriptionsResponse403,
      404: UsersModel.getUserNotificationSubscriptionsResponse404,
      429: UsersModel.getUserNotificationSubscriptionsResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'List Notification Subscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
      operationId: 'getUserNotificationSubscriptions',
    },
  })
  .post('/users/:id/notification_subscriptions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.createUserNotificationSubscriptionsParams,
    headers: UsersModel.createUserNotificationSubscriptionsHeaders,
    body: UsersModel.createUserNotificationSubscriptionsBody,
    response: {
      200: UsersModel.createUserNotificationSubscriptionsResponse200,
      400: UsersModel.createUserNotificationSubscriptionsResponse400,
      401: UsersModel.createUserNotificationSubscriptionsResponse401,
      403: UsersModel.createUserNotificationSubscriptionsResponse403,
      422: UsersModel.createUserNotificationSubscriptionsResponse422,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create Notification Subcriptions',
      description:
        'Create new Notification Subscriptions for the given User.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'createUserNotificationSubscriptions',
    },
  })
  .post('/users/:id/notification_subscriptions/unsubscribe', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unsubscribeUserNotificationSubscriptionsParams,
    headers: UsersModel.unsubscribeUserNotificationSubscriptionsHeaders,
    body: UsersModel.unsubscribeUserNotificationSubscriptionsBody,
    response: {
      200: UsersModel.unsubscribeUserNotificationSubscriptionsResponse200,
      401: UsersModel.unsubscribeUserNotificationSubscriptionsResponse401,
      403: UsersModel.unsubscribeUserNotificationSubscriptionsResponse403,
      404: UsersModel.unsubscribeUserNotificationSubscriptionsResponse404,
      422: UsersModel.unsubscribeUserNotificationSubscriptionsResponse422,
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove Notification Subscriptions',
      description:
        'Unsubscribe the given User from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'unsubscribeUserNotificationSubscriptions',
    },
  })
  .get('/users/:id/oncall_handoff_notification_rules', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserHandoffNotificationRulesParams,
    headers: UsersModel.getUserHandoffNotificationRulesHeaders,
    response: {
      200: UsersModel.getUserHandoffNotificationRulesResponse200,
      400: UsersModel.getUserHandoffNotificationRulesResponse400,
      401: UsersModel.getUserHandoffNotificationRulesResponse401,
      403: UsersModel.getUserHandoffNotificationRulesResponse403,
      429: UsersModel.getUserHandoffNotificationRulesResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "List a User's Handoff Notification Rules",
      description:
        'List Handoff Notification Rules of your PagerDuty User.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      operationId: 'getUserHandoffNotificationRules',
    },
  })
  .post('/users/:id/oncall_handoff_notification_rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.createUserHandoffNotificationRuleParams,
    headers: UsersModel.createUserHandoffNotificationRuleHeaders,
    body: UsersModel.createUserHandoffNotificationRuleBody,
    response: {
      201: UsersModel.createUserHandoffNotificationRuleResponse201,
      400: UsersModel.createUserHandoffNotificationRuleResponse400,
      401: UsersModel.createUserHandoffNotificationRuleResponse401,
      402: UsersModel.createUserHandoffNotificationRuleResponse402,
      403: UsersModel.createUserHandoffNotificationRuleResponse403,
      429: UsersModel.createUserHandoffNotificationRuleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a User Handoff Notification Rule',
      description:
        'Create a new Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      operationId: 'createUserHandoffNotificationRule',
    },
  })
  .get(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.getUserHandoffNotifiactionRuleParams,
      headers: UsersModel.getUserHandoffNotifiactionRuleHeaders,
      response: {
        200: UsersModel.getUserHandoffNotifiactionRuleResponse200,
        400: UsersModel.getUserHandoffNotifiactionRuleResponse400,
        401: UsersModel.getUserHandoffNotifiactionRuleResponse401,
        403: UsersModel.getUserHandoffNotifiactionRuleResponse403,
        404: UsersModel.getUserHandoffNotifiactionRuleResponse404,
        429: UsersModel.getUserHandoffNotifiactionRuleResponse429,
      },
      detail: {
        tags: ['Users'],
        summary: "Get a user's handoff notification rule",
        description:
          "Get details about a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
        operationId: 'getUserHandoffNotifiactionRule',
      },
    },
  )
  .put(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.updateUserHandoffNotificationParams,
      headers: UsersModel.updateUserHandoffNotificationHeaders,
      body: UsersModel.updateUserHandoffNotificationBody,
      response: {
        200: UsersModel.updateUserHandoffNotificationResponse200,
        400: UsersModel.updateUserHandoffNotificationResponse400,
        401: UsersModel.updateUserHandoffNotificationResponse401,
        402: UsersModel.updateUserHandoffNotificationResponse402,
        403: UsersModel.updateUserHandoffNotificationResponse403,
        404: UsersModel.updateUserHandoffNotificationResponse404,
        429: UsersModel.updateUserHandoffNotificationResponse429,
      },
      detail: {
        tags: ['Users'],
        summary: "Update a User's Handoff Notification Rule",
        description:
          "Update a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
        operationId: 'updateUserHandoffNotification',
      },
    },
  )
  .delete(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.deleteUserHandoffNotificationRuleParams,
      headers: UsersModel.deleteUserHandoffNotificationRuleHeaders,
      response: {
        204: t.Void(),
        401: UsersModel.deleteUserHandoffNotificationRuleResponse401,
        403: UsersModel.deleteUserHandoffNotificationRuleResponse403,
        404: UsersModel.deleteUserHandoffNotificationRuleResponse404,
        429: UsersModel.deleteUserHandoffNotificationRuleResponse429,
      },
      detail: {
        tags: ['Users'],
        summary: "Delete a User's Handoff Notification rule",
        description:
          "Remove a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
        operationId: 'deleteUserHandoffNotificationRule',
      },
    },
  )
  .get('/users/:id/sessions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserSessionsParams,
    headers: UsersModel.getUserSessionsHeaders,
    response: {
      200: UsersModel.getUserSessionsResponse200,
      400: UsersModel.getUserSessionsResponse400,
      401: UsersModel.getUserSessionsResponse401,
      403: UsersModel.getUserSessionsResponse403,
      404: UsersModel.getUserSessionsResponse404,
      429: UsersModel.getUserSessionsResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "List a user's active sessions",
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [List OAuth Delegations endpoint](https://developer.pagerduty.com/api-reference/4f8e257df4468-list-a-user-s-delegations) instead.\n\nList active sessions of a PagerDuty user.\n\nBeginning November 2021, active sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n',
      operationId: 'getUserSessions',
    },
  })
  .delete('/users/:id/sessions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserSessionsParams,
    headers: UsersModel.deleteUserSessionsHeaders,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUserSessionsResponse401,
      403: UsersModel.deleteUserSessionsResponse403,
      404: UsersModel.deleteUserSessionsResponse404,
      429: UsersModel.deleteUserSessionsResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete all user sessions',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete all user sessions.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nIf you are interested in deleting mobile app sessions, refer to the Delete OAuth Delegations endpoint.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n',
      operationId: 'deleteUserSessions',
    },
  })
  .get('/users/:id/sessions/:type/:session_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserSessionParams,
    headers: UsersModel.getUserSessionHeaders,
    response: {
      200: UsersModel.getUserSessionResponse200,
      400: UsersModel.getUserSessionResponse400,
      401: UsersModel.getUserSessionResponse401,
      403: UsersModel.getUserSessionResponse403,
      404: UsersModel.getUserSessionResponse404,
      429: UsersModel.getUserSessionResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Get a user's session",
      description:
        "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [Get OAuth Delegation endpoint](https://developer.pagerduty.com/api-reference/3e32112cd7324-get-a-user-s-delegation) instead.\nGet details about a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n",
      operationId: 'getUserSession',
    },
  })
  .delete('/users/:id/sessions/:type/:session_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserSessionParams,
    headers: UsersModel.deleteUserSessionHeaders,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUserSessionResponse401,
      403: UsersModel.deleteUserSessionResponse403,
      404: UsersModel.deleteUserSessionResponse404,
      429: UsersModel.deleteUserSessionResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Delete a user's session",
      description:
        "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n",
      operationId: 'deleteUserSession',
    },
  })
  .get('/users/:id/status_update_notification_rules', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserStatusUpdateNotificationRulesParams,
    query: UsersModel.getUserStatusUpdateNotificationRulesQuery,
    headers: UsersModel.getUserStatusUpdateNotificationRulesHeaders,
    response: {
      200: UsersModel.getUserStatusUpdateNotificationRulesResponse200,
      400: UsersModel.getUserStatusUpdateNotificationRulesResponse400,
      401: UsersModel.getUserStatusUpdateNotificationRulesResponse401,
      403: UsersModel.getUserStatusUpdateNotificationRulesResponse403,
      429: UsersModel.getUserStatusUpdateNotificationRulesResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "List a user's status update notification rules",
      description:
        'List status update notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      operationId: 'getUserStatusUpdateNotificationRules',
    },
  })
  .post('/users/:id/status_update_notification_rules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.createUserStatusUpdateNotificationRuleParams,
    headers: UsersModel.createUserStatusUpdateNotificationRuleHeaders,
    body: UsersModel.createUserStatusUpdateNotificationRuleBody,
    response: {
      201: UsersModel.createUserStatusUpdateNotificationRuleResponse201,
      400: UsersModel.createUserStatusUpdateNotificationRuleResponse400,
      401: UsersModel.createUserStatusUpdateNotificationRuleResponse401,
      402: UsersModel.createUserStatusUpdateNotificationRuleResponse402,
      403: UsersModel.createUserStatusUpdateNotificationRuleResponse403,
      429: UsersModel.createUserStatusUpdateNotificationRuleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a user status update notification rule',
      description:
        'Create a new status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      operationId: 'createUserStatusUpdateNotificationRule',
    },
  })
  .get(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.getUserStatusUpdateNotificationRuleParams,
      query: UsersModel.getUserStatusUpdateNotificationRuleQuery,
      headers: UsersModel.getUserStatusUpdateNotificationRuleHeaders,
      response: {
        200: UsersModel.getUserStatusUpdateNotificationRuleResponse200,
        400: UsersModel.getUserStatusUpdateNotificationRuleResponse400,
        401: UsersModel.getUserStatusUpdateNotificationRuleResponse401,
        403: UsersModel.getUserStatusUpdateNotificationRuleResponse403,
        404: UsersModel.getUserStatusUpdateNotificationRuleResponse404,
        429: UsersModel.getUserStatusUpdateNotificationRuleResponse429,
      },
      detail: {
        tags: ['Users'],
        summary: "Get a user's status update notification rule",
        description:
          "Get details about a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
        operationId: 'getUserStatusUpdateNotificationRule',
      },
    },
  )
  .put(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.updateUserStatusUpdateNotificationRuleParams,
      headers: UsersModel.updateUserStatusUpdateNotificationRuleHeaders,
      body: UsersModel.updateUserStatusUpdateNotificationRuleBody,
      response: {
        200: UsersModel.updateUserStatusUpdateNotificationRuleResponse200,
        400: UsersModel.updateUserStatusUpdateNotificationRuleResponse400,
        401: UsersModel.updateUserStatusUpdateNotificationRuleResponse401,
        402: UsersModel.updateUserStatusUpdateNotificationRuleResponse402,
        403: UsersModel.updateUserStatusUpdateNotificationRuleResponse403,
        404: UsersModel.updateUserStatusUpdateNotificationRuleResponse404,
        429: UsersModel.updateUserStatusUpdateNotificationRuleResponse429,
      },
      detail: {
        tags: ['Users'],
        summary: "Update a user's status update notification rule",
        description:
          "Update a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
        operationId: 'updateUserStatusUpdateNotificationRule',
      },
    },
  )
  .delete(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.deleteUserStatusUpdateNotificationRuleParams,
      headers: UsersModel.deleteUserStatusUpdateNotificationRuleHeaders,
      response: {
        204: t.Void(),
        401: UsersModel.deleteUserStatusUpdateNotificationRuleResponse401,
        403: UsersModel.deleteUserStatusUpdateNotificationRuleResponse403,
        404: UsersModel.deleteUserStatusUpdateNotificationRuleResponse404,
        429: UsersModel.deleteUserStatusUpdateNotificationRuleResponse429,
      },
      detail: {
        tags: ['Users'],
        summary: "Delete a user's status update notification rule",
        description:
          "Remove a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
        operationId: 'deleteUserStatusUpdateNotificationRule',
      },
    },
  )
  .post('/users/:id/regenerate_private_url_key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.regenerateUserPrivateUrlKeyParams,
    headers: UsersModel.regenerateUserPrivateUrlKeyHeaders,
    response: {
      200: UsersModel.regenerateUserPrivateUrlKeyResponse200,
      401: UsersModel.regenerateUserPrivateUrlKeyResponse401,
      403: UsersModel.regenerateUserPrivateUrlKeyResponse403,
      404: UsersModel.regenerateUserPrivateUrlKeyResponse404,
      429: UsersModel.regenerateUserPrivateUrlKeyResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: "Regenerate a user's calendar feed URL key",
      description:
        "Regenerate the private URL key used to construct a user's personal iCal calendar feed URLs\n(`http_cal_url` and `web_cal_url`). The old key is immediately invalidated; callers should\nupdate any stored feed subscriptions with the new key.\n\nA user may only regenerate their own key. Account admins may regenerate on behalf of any user.\n\nThe calendar feed URLs act as bearer credentials: anyone with the URL can read that user's\non-call calendar without further authentication. Rotate the key here whenever a URL may\nhave been exposed (for example, if it was shared outside the intended audience or if an\nadmin with `can_update_user` retrieved it via `GET /users/{id}?include[]=calendar_urls`).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and\nother data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      operationId: 'regenerateUserPrivateUrlKey',
    },
  })
  .get('/users/me', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getCurrentUserQuery,
    headers: UsersModel.getCurrentUserHeaders,
    response: {
      200: UsersModel.getCurrentUserResponse200,
      400: UsersModel.getCurrentUserResponse400,
      429: UsersModel.getCurrentUserResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get the current user',
      description:
        'Get details about the current user.\n\nThis endpoint can only be used with a [user-level API key](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or a key generated through an OAuth flow. This will not work if the request is made with an account-level access token.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n',
      operationId: 'getCurrentUser',
    },
  })
