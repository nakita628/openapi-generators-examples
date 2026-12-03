import { Hono } from 'hono'
import {
  getTeamsHandler,
  postTeamsHandler,
  getTeamsIdHandler,
  putTeamsIdHandler,
  deleteTeamsIdHandler,
  getTeamsIdAuditRecordsHandler,
  putTeamsIdEscalationPoliciesEscalationPolicyIdHandler,
  deleteTeamsIdEscalationPoliciesEscalationPolicyIdHandler,
  getTeamsIdMembersHandler,
  getTeamsIdNotificationSubscriptionsHandler,
  postTeamsIdNotificationSubscriptionsHandler,
  postTeamsIdNotificationSubscriptionsUnsubscribeHandler,
  putTeamsIdUsersUserIdHandler,
  deleteTeamsIdUsersUserIdHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams',
    postTeamsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id',
    getTeamsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:id',
    putTeamsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id',
    deleteTeamsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/audit/records',
    getTeamsIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:id/escalation_policies/:escalation_policy_id',
    putTeamsIdEscalationPoliciesEscalationPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id/escalation_policies/:escalation_policy_id',
    deleteTeamsIdEscalationPoliciesEscalationPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/members',
    getTeamsIdMembersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/notification_subscriptions',
    getTeamsIdNotificationSubscriptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:id/notification_subscriptions',
    postTeamsIdNotificationSubscriptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:id/notification_subscriptions/unsubscribe',
    postTeamsIdNotificationSubscriptionsUnsubscribeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/teams/:id/users/:user_id',
    putTeamsIdUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id/users/:user_id',
    deleteTeamsIdUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
