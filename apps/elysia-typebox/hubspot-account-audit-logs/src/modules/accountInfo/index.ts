import { Elysia, t } from 'elysia'
import {
  ActingUserSchema,
  CollectionResponseHydratedCriticalActionForwardPagingSchema,
  CollectionResponsePublicApiUserActionEventForwardPagingSchema,
  CollectionResponsePublicLoginAuditForwardPagingSchema,
  ForwardPagingSchema,
  HydratedCriticalActionSchema,
  NextPageSchema,
  PublicApiUserActionEventSchema,
  PublicLoginAuditSchema,
} from '../../components/schemas'
import { AccountInfoModel } from './model'

export const accountInfo = new Elysia()
  .model({
    ActingUser: ActingUserSchema,
    CollectionResponseHydratedCriticalActionForwardPaging:
      CollectionResponseHydratedCriticalActionForwardPagingSchema,
    CollectionResponsePublicApiUserActionEventForwardPaging:
      CollectionResponsePublicApiUserActionEventForwardPagingSchema,
    CollectionResponsePublicLoginAuditForwardPaging:
      CollectionResponsePublicLoginAuditForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    HydratedCriticalAction: HydratedCriticalActionSchema,
    NextPage: NextPageSchema,
    PublicApiUserActionEvent: PublicApiUserActionEventSchema,
    PublicLoginAudit: PublicLoginAuditSchema,
  })
  .get('/account-info/2026-09/activity/audit-logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountInfoModel.getAccountInfo202609ActivityAuditLogsQuery,
    response: { 200: 'CollectionResponsePublicApiUserActionEventForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve audit logs',
      description:
        'Retrieve activity history for user actions related to approvals, content updates, CRM object updates, security activity, and more (Enterprise only). Learn more about [activities included in audit log exports](https://knowledge.hubspot.com/account-management/view-and-export-account-activity-history-in-a-centralized-audit-log?hubs_content=knowledge.hubspot.com/account-management/view-and-export-account-activity-history&hubs_content-cta=centralized%20audit%20log#data-included-in-the-centralized-audit-log).',
      operationId: 'get-/account-info/2026-09/activity/audit-logs',
      security: [
        { oauth2: ['account-info.security.read'] },
        { oauth2: ['account.audit_logs.read'] },
      ],
    },
  })
  .get('/account-info/2026-09/activity/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountInfoModel.getAccountInfo202609ActivityLoginQuery,
    response: { 200: 'CollectionResponsePublicLoginAuditForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve login activity',
      description:
        'Retrieve logs of user actions related to [login activity](https://knowledge.hubspot.com/account-management/view-and-export-account-activity-history#account-login-history).',
      operationId: 'get-/account-info/2026-09/activity/login',
      security: [{ oauth2: ['account-info.security.read'] }],
    },
  })
  .get('/account-info/2026-09/activity/security', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountInfoModel.getAccountInfo202609ActivitySecurityQuery,
    response: { 200: 'CollectionResponseHydratedCriticalActionForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve security history',
      description:
        'Retrieve logs of user actions related to [security activity](https://knowledge.hubspot.com/account-management/view-and-export-account-activity-history#security-activity-history).',
      operationId: 'get-/account-info/2026-09/activity/security',
      security: [{ oauth2: ['account-info.security.read'] }],
    },
  })
