import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersIdHandler,
  putUsersIdHandler,
  deleteUsersIdHandler,
  getUsersIdAuditRecordsHandler,
  getUsersIdContactMethodsHandler,
  postUsersIdContactMethodsHandler,
  getUsersIdContactMethodsContactMethodIdHandler,
  putUsersIdContactMethodsContactMethodIdHandler,
  deleteUsersIdContactMethodsContactMethodIdHandler,
  getUsersIdOauthDelegationsHandler,
  getUsersIdOauthDelegationsDelegationIdHandler,
  getUsersIdLicenseHandler,
  getUsersIdNotificationRulesHandler,
  postUsersIdNotificationRulesHandler,
  getUsersIdNotificationRulesNotificationRuleIdHandler,
  putUsersIdNotificationRulesNotificationRuleIdHandler,
  deleteUsersIdNotificationRulesNotificationRuleIdHandler,
  getUsersIdNotificationSubscriptionsHandler,
  postUsersIdNotificationSubscriptionsHandler,
  postUsersIdNotificationSubscriptionsUnsubscribeHandler,
  getUsersIdOncallHandoffNotificationRulesHandler,
  postUsersIdOncallHandoffNotificationRulesHandler,
  getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleIdHandler,
  putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleIdHandler,
  deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleIdHandler,
  getUsersIdSessionsHandler,
  deleteUsersIdSessionsHandler,
  getUsersIdSessionsTypeSessionIdHandler,
  deleteUsersIdSessionsTypeSessionIdHandler,
  getUsersIdStatusUpdateNotificationRulesHandler,
  postUsersIdStatusUpdateNotificationRulesHandler,
  getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleIdHandler,
  putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleIdHandler,
  deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleIdHandler,
  postUsersIdRegeneratePrivateUrlKeyHandler,
  getUsersMeHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id',
    putUsersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id',
    deleteUsersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/audit/records',
    getUsersIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/contact_methods',
    getUsersIdContactMethodsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/contact_methods',
    postUsersIdContactMethodsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/contact_methods/:contact_method_id',
    getUsersIdContactMethodsContactMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/contact_methods/:contact_method_id',
    putUsersIdContactMethodsContactMethodIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/contact_methods/:contact_method_id',
    deleteUsersIdContactMethodsContactMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/oauth_delegations',
    getUsersIdOauthDelegationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/oauth_delegations/:delegation_id',
    getUsersIdOauthDelegationsDelegationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/license',
    getUsersIdLicenseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/notification_rules',
    getUsersIdNotificationRulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/notification_rules',
    postUsersIdNotificationRulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/notification_rules/:notification_rule_id',
    getUsersIdNotificationRulesNotificationRuleIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/notification_rules/:notification_rule_id',
    putUsersIdNotificationRulesNotificationRuleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/notification_rules/:notification_rule_id',
    deleteUsersIdNotificationRulesNotificationRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/notification_subscriptions',
    getUsersIdNotificationSubscriptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/notification_subscriptions',
    postUsersIdNotificationSubscriptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/notification_subscriptions/unsubscribe',
    postUsersIdNotificationSubscriptionsUnsubscribeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules',
    getUsersIdOncallHandoffNotificationRulesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/oncall_handoff_notification_rules',
    postUsersIdOncallHandoffNotificationRulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id/oncall_handoff_notification_rules/:oncall_handoff_notification_rule_id',
    deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id/sessions',
    getUsersIdSessionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/sessions',
    deleteUsersIdSessionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/sessions/:type/:session_id',
    getUsersIdSessionsTypeSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/sessions/:type/:session_id',
    deleteUsersIdSessionsTypeSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/status_update_notification_rules',
    getUsersIdStatusUpdateNotificationRulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/status_update_notification_rules',
    postUsersIdStatusUpdateNotificationRulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id/status_update_notification_rules/:status_update_notification_rule_id',
    deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/users/:id/regenerate_private_url_key',
    postUsersIdRegeneratePrivateUrlKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
