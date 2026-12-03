import { t } from 'elysia'
import { LogTypeSchema } from './schemas'

export const TailnetParamsSchema = t.String({ example: 'example.com' })

export const FieldsParamsSchema = t.UnionEnum(['all', 'default'], {
  example: 'all',
  default: undefined,
})

export const DeviceIdParamsSchema = t.String()

export const AttributeKeyParamsSchema = t.String({ maxLength: 128 })

export const UserInviteIdParamsSchema = t.String()

export const DeviceInviteIdParamsSchema = t.String()

export const StartParamsSchema = t.String({ example: '2023-12-19T16:39:57-08:00' })

export const EndParamsSchema = t.String({ example: '2023-12-22T02:15:23-08:00' })

export const ActorParamsSchema = t.Array(t.String(), { example: ['uc4p8fRHvJ11DEVEL', '~bob'] })

export const TargetParamsSchema = t.Array(t.String(), { example: ['mytarget1', 'sometarget2'] })

export const EventParamsSchema = t.Array(
  t.UnionEnum(
    [
      'ADMIN_CONSOLE.LOGIN',
      'ADMIN_CONSOLE.LOGOUT',
      'API_KEY.CREATE',
      'API_KEY.EXPIRED',
      'API_KEY.REVOKE',
      'BILLING.CANCEL.SUBSCRIPTION',
      'BILLING.CREATE.SUBSCRIPTION',
      'BILLING.UPDATE.ADDRESS',
      'BILLING.UPDATE.BILLING_OWNER',
      'BILLING.UPDATE.EMAIL',
      'BILLING.UPDATE.PAYMENT_INFO',
      'BILLING.UPDATE.STRIPE_CUSTOMER_ID',
      'BILLING.UPDATE.SUBSCRIPTION',
      'FAILED_REQUEST.UPDATE',
      'GROUP.PUSH_GROUP.ATTRIBUTES',
      'GROUP.UPDATE.USER_ROLE',
      'INVITE.ACCEPT.FEATURE',
      'INVITE.ACCEPT.NODE_SHARE',
      'INVITE.ACCEPT.TAILNET_INVITE',
      'INVITE.CREATE.FEATURE',
      'INVITE.CREATE.NODE_SHARE',
      'INVITE.CREATE.TAILNET_INVITE',
      'INVITE.DELETE.NODE_SHARE',
      'INVITE.DELETE.TAILNET_INVITE',
      'INVITE.RESEND.NODE_SHARE',
      'INVITE.RESEND.TAILNET_INVITE',
      'NODE.APPROVE',
      'NODE.CREATE',
      'NODE.CREATE.ATTRIBUTES',
      'NODE.DELETE',
      'NODE.DELETE.ATTRIBUTES',
      'NODE.DISABLE.KEY_EXPIRY',
      'NODE.DISCONNECT_NODE.CLIENT_LOG',
      'NODE.ENABLE.KEY_EXPIRY',
      'NODE.EXPIRED.KEY_EXPIRY_TIME',
      'NODE.LOGIN',
      'NODE.LOGOUT',
      'NODE.REVOKE',
      'NODE.UPDATE.ACL_TAGS',
      'NODE.UPDATE.ALLOWED_IPS',
      'NODE.UPDATE.ATTRIBUTES',
      'NODE.UPDATE.AUTO_APPROVED_ROUTES',
      'NODE.UPDATE.EXIT_NODE',
      'NODE.UPDATE.KEY_EXPIRY_TIME',
      'NODE.UPDATE.MACHINE_NAME',
      'NODE.UPDATE.POSTURE_IDENTITY',
      'NODE.UPDATE.TKA',
      'SHARE.CREATE',
      'SHARE.DELETE',
      'SHARE.UPDATE',
      'TAILNET.ACCEPT.FEATURE',
      'TAILNET.CREATE',
      'TAILNET.CREATE.LOGSTREAM_ENDPOINT',
      'TAILNET.CREATE.POSTURE_INTEGRATION',
      'TAILNET.CREATE.TKA',
      'TAILNET.DELETE.LOGSTREAM_ENDPOINT',
      'TAILNET.DELETE.POSTURE_INTEGRATION',
      'TAILNET.DELETE.TKA',
      'TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY',
      'TAILNET.DISABLE.COLLECT_SERVICES',
      'TAILNET.DISABLE.FILE_SHARING',
      'TAILNET.DISABLE.GEOSTEERING',
      'TAILNET.DISABLE.HTTPS',
      'TAILNET.DISABLE.LOG_EXIT_FLOWS',
      'TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED',
      'TAILNET.DISABLE.MAGIC_DNS',
      'TAILNET.DISABLE.MULLVAD_VPN',
      'TAILNET.DISABLE.NETWORK_FLOW_LOGGING',
      'TAILNET.DISABLE.SCIM',
      'TAILNET.DISABLE.TKA',
      'TAILNET.DISABLE.USER_APPROVAL_REQUIRED',
      'TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY',
      'TAILNET.ENABLE.COLLECT_SERVICES',
      'TAILNET.ENABLE.FILE_SHARING',
      'TAILNET.ENABLE.GEOSTEERING',
      'TAILNET.ENABLE.HTTPS',
      'TAILNET.ENABLE.LOG_EXIT_FLOWS',
      'TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED',
      'TAILNET.ENABLE.MAGIC_DNS',
      'TAILNET.ENABLE.MULLVAD_VPN',
      'TAILNET.ENABLE.NETWORK_FLOW_LOGGING',
      'TAILNET.ENABLE.SCIM',
      'TAILNET.ENABLE.TKA',
      'TAILNET.ENABLE.USER_APPROVAL_REQUIRED',
      'TAILNET.JOIN',
      'TAILNET.JOIN_WAITLIST.FEATURE',
      'TAILNET.LEAVE',
      'TAILNET.UPDATE.ACCOUNT_EMAIL',
      'TAILNET.UPDATE.ACL',
      'TAILNET.UPDATE.DNS_CONFIG',
      'TAILNET.UPDATE.LOGSTREAM_ENDPOINT',
      'TAILNET.UPDATE.MAX_KEY_DURATION',
      'TAILNET.UPDATE.POSTURE_INTEGRATION',
      'TAILNET.UPDATE.ROUTE_SELECTION',
      'TAILNET.UPDATE.SECURITY_EMAIL',
      'TAILNET.UPDATE.SUPPORT_EMAIL',
      'TAILNET.UPDATE.TCD',
      'TAILNET.UPDATE.TKA',
      'TAILNET.VERIFY.ACCOUNT_EMAIL',
      'TAILNET.VERIFY.SECURITY_EMAIL',
      'TAILNET.VERIFY.SUPPORT_EMAIL',
      'USER.APPROVE',
      'USER.CREATE',
      'USER.DELETE',
      'USER.INVITE',
      'USER.PUSH_USER.ATTRIBUTES',
      'USER.RESEND.TAILNET_INVITE',
      'USER.RESTORE',
      'USER.RESTORE_GLOBAL',
      'USER.SUSPEND',
      'USER.SUSPEND_GLOBAL',
      'USER.UPDATE.USER_ROLE',
      'WEBHOOK_ENDPOINT.CREATE',
      'WEBHOOK_ENDPOINT.DELETE',
      'WEBHOOK_ENDPOINT.UPDATE.SECRET',
      'WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS',
      'WEB_INTERFACE.LOGIN',
      'WEB_INTERFACE.LOGOUT',
      'PAM_CONNECTOR.CREATE',
      'PAM_CONNECTOR.CREATE.ACCESS_TOKEN',
      'PAM_CONNECTOR.DELETE',
      'PAM_CONNECTOR.DISABLE.ACCESS_TOKEN',
      'PAM_CONNECTOR.UPDATE',
      'PAM_SERVICE.CREATE',
      'PAM_SERVICE.DELETE',
      'PAM_SERVICE.UPDATE',
      'PAM_SERVICE_ACCOUNT.CREATE',
      'PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN',
      'PAM_SERVICE_ACCOUNT.DELETE',
      'PAM_SERVICE_ACCOUNT.UPDATE',
      'PAM_SETTINGS.CREATE.CUSTOM_DOMAIN',
      'PAM_SETTINGS.CREATE.NOTIFICATION',
      'PAM_SETTINGS.CREATE.RECORDING_STORAGE',
      'PAM_SETTINGS.DELETE.CUSTOM_DOMAIN',
      'PAM_SETTINGS.DELETE.NOTIFICATION',
      'PAM_SETTINGS.DELETE.RECORDING_STORAGE',
      'PAM_SETTINGS.UPDATE',
      'PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN',
      'PAM_SETTINGS.UPDATE.NOTIFICATION',
      'PAM_SETTINGS.UPDATE.SETUP_WIZARD',
    ],
    { default: undefined },
  ),
  { example: ['USER.CREATE', 'NODE.CREATE'] },
)

export const LogTypeParamsSchema = LogTypeSchema

export const AllParamsSchema = t.Boolean({ example: true })

export const KeyIdParamsSchema = t.String({ example: 'k123456CNTRL' })

export const AcceptHeaderParamParamsSchema = t.String()

export const IdParamsSchema = t.String({ example: 'p56wQiqrn7mfDEVEL' })

export const UserIdParamsSchema = t.String()

export const ContactTypeParamsSchema = t.UnionEnum(['account', 'support', 'security'], {
  example: 'account',
  default: undefined,
})

export const EndpointIdParamsSchema = t.String()

export const ServiceNameParamsSchema = t.String()

export const AppIdParamsSchema = t.String({ example: 'a123456CNTRL' })

export const OrganizationParamsSchema = t.String({ example: '-' })
