import { t } from 'elysia'

export const BalancePlatformNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResourceReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  },
  { additionalProperties: false },
)

export const ReportNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    downloadUrl: t.String({
      description:
        'The URL at which you can download the report. To download, you must authenticate your GET request with your [API credentials](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/overview).',
    }),
    fileName: t.String({ description: 'The filename of the report.' }),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    reportType: t.String({
      description:
        'The type of report. Possible values:\n\n- `balanceplatform_accounting_interactive_report`\n- `balanceplatform_accounting_report`\n- `balanceplatform_balance_report`\n- `balanceplatform_fee_report`\n- `balanceplatform_payment_instrument_report`\n- `balanceplatform_payout_report`\n- `balanceplatform_statement_report`\n\n',
    }),
  },
  { additionalProperties: false },
)

export const ReportNotificationRequestSchema = t.Object(
  {
    data: ReportNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.report.created', { description: 'Type of webhook.' }),
  },
  { additionalProperties: false },
)

export const ResourceSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
  },
  { additionalProperties: false },
)
