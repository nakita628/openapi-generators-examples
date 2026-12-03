import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  postWebhooksRegistrationsBody: t.Object({
    topic: t.UnionEnum(
      [
        'listings/update',
        'listings/publish',
        'listings/bumps-ran-out',
        'orders/create',
        'orders/update',
        'payments/create',
        'payments/update',
        'app/uninstalled',
      ],
      {
        description:
          'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
        default: undefined,
      },
    ),
    url: t.String(),
  }),
  getWebhooksRegistrationsByIdParams: t.Object({ id: t.String() }),
  deleteWebhooksRegistrationsByIdParams: t.Object({ id: t.String() }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
