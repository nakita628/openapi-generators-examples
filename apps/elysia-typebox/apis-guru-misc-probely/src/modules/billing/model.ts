import { t, type UnwrapSchema } from 'elysia'

export const BillingModel = {
  putBillingResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putBillingResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchBillingResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchBillingResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postBillingEstimateResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postBillingEstimateResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postBillingEstimateResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postBillingSubscribeResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postBillingSubscribeResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postBillingSubscribeResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
} as const

export type BillingModel = {
  [k in keyof typeof BillingModel]: UnwrapSchema<(typeof BillingModel)[k]>
}
