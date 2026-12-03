import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  WebhookController_getAppPortalAccessParams: t.Object({ organizationId: t.String() }),
  WebhookController_getAppPortalAccessHeaders: t.Object({
    'x-daytona-organization-id': t.Optional(t.String()),
  }),
  WebhookController_getInitializationStatusParams: t.Object({ organizationId: t.String() }),
  WebhookController_getInitializationStatusHeaders: t.Object({
    'x-daytona-organization-id': t.Optional(t.String()),
  }),
  WebhookController_initializeWebhooksParams: t.Object({ organizationId: t.String() }),
  WebhookController_initializeWebhooksHeaders: t.Object({
    'x-daytona-organization-id': t.Optional(t.String()),
  }),
  WebhookController_refreshEndpointsParams: t.Object({ organizationId: t.String() }),
  WebhookController_refreshEndpointsHeaders: t.Object({
    'x-daytona-organization-id': t.Optional(t.String()),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
