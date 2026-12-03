import { t, type UnwrapSchema } from 'elysia'
import {
  WebhookSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../../components/schemas'

export const WebhooksModel = {
  getWebhooksResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(WebhookSchema, { description: 'Webhook objects' })),
  }),
  getWebhooksResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getWebhooksResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postWebhooksResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postWebhooksResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postWebhooksResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  postWebhooksResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getWebhooksByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putWebhooksByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putWebhooksByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putWebhooksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteWebhooksByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteWebhooksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchWebhooksByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchWebhooksByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchWebhooksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchWebhooksByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchWebhooksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
