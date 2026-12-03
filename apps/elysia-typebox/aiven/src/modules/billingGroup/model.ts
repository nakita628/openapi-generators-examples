import { t, type UnwrapSchema } from 'elysia'

export const BillingGroupModel = {
  BillingGroupCreditsListParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupCreditsClaimParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupGetParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupUpdateParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupDeleteParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupEventListParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupInvoiceCsvGetParams: t.Object({
    billing_group_id: t.String(),
    invoice_number: t.String(),
  }),
  BillingGroupInvoiceCsvGetQuery: t.Object({ cookie: t.String(), project: t.Optional(t.String()) }),
  BillingGroupInvoiceCsvGetResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupInvoiceDownloadParams: t.Object({
    billing_group_id: t.String(),
    invoice_number: t.String(),
    download_cookie: t.String(),
  }),
  BillingGroupInvoiceDownloadResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupInvoiceGetParams: t.Object({
    billing_group_id: t.String(),
    invoice_number: t.String(),
  }),
  BillingGroupInvoiceGetResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupInvoiceLinesListParams: t.Object({
    billing_group_id: t.String(),
    invoice_number: t.String(),
  }),
  BillingGroupInvoiceLinesListResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupInvoiceListParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupInvoiceListResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupProjectAssignParams: t.Object({ billing_group_id: t.String(), project: t.String() }),
  BillingGroupProjectListParams: t.Object({ billing_group_id: t.String() }),
  BillingGroupProjectsAssignParams: t.Object({ billing_group_id: t.String() }),
} as const

export type BillingGroupModel = {
  [k in keyof typeof BillingGroupModel]: UnwrapSchema<(typeof BillingGroupModel)[k]>
}
