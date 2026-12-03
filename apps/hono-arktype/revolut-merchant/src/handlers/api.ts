import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MerchantOrderExternalReferenceSchema,
  OrderStateSchema,
  OrderCreationV4Schema,
  OrderUpdateV4Schema,
  IncrementalAuthorisationRequestSchema,
  OrderCaptureV2Schema,
  OrderRefundV2Schema,
  SavedPaymentMethodSchema,
  CustomerCreationV2Schema,
  CustomerUpdateV2Schema,
  PaymentMethodUpdateSchema,
  DisputeEvidenceCreationSchema,
  DisputeChallengeSchema,
  SubscriptionPlanCreationSchema,
  SubscriptionCreationSchema,
  SubscriptionUpdateSchema,
  SubscriptionChangePlanSchema,
  SubscriptionUpdateRenewalDateSchema,
  SubscriptionUsageCreationSchema,
  SubscriptionUsageUpdateSchema,
  PayoutStateSchema,
  ReportRunSettlementReportSchema,
  ReportRunCustomReportSchema,
  ReportRunPaymentsReportSchema,
  ReportRunPayoutReportSchema,
  ReportRunIcppReportSchema,
  WebhookCreationSchema,
  WebhookUpdateSchema,
  SynchronousWebhookCreationSchema,
  LocationCreationSchema,
  LocationUpdateSchema,
  TerminalOperationModeSchema,
  PaymentIntentCreationSchema,
  PaymentIntentIdSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/orders',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'customer_id?': 'string.uuid',
        'merchant_order_data_reference?': MerchantOrderExternalReferenceSchema,
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OrderStateSchema).array(),
        ),
        'location_id?': type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', OrderCreationV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/orders/:order_id',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', OrderUpdateV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/increment-authorisation',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', IncrementalAuthorisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/capture',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', OrderCaptureV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/cancel',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/refund',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    ),
    sValidator('json', OrderRefundV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id/payments',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payments',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', SavedPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'page_token?': 'string.uuid',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/customers',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', CustomerCreationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', CustomerUpdateV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'only_merchant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        payment_method_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        payment_method_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        payment_method_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', PaymentMethodUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'needs_response' | 'under_review' | 'won' | 'lost'").array(),
        ),
        'payment_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes/:dispute_id',
    sValidator(
      'param',
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/accept',
    sValidator(
      'param',
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/evidences',
    sValidator(
      'param',
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
        'content-type': 'string',
      }),
    ),
    sValidator('form', DisputeEvidenceCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/challenge',
    sValidator(
      'param',
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', DisputeChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payments/:payment_id',
    sValidator(
      'param',
      type({
        payment_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page_token?': 'string.uuid',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-plans',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', SubscriptionPlanCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans/:subscription_plan_id',
    sValidator(
      'param',
      type({
        subscription_plan_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_reference?': 'string',
        'page_token?': 'string.uuid',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    ),
    sValidator('json', SubscriptionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscriptions/:subscription_id',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/cancel',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-plan',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', SubscriptionChangePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-renewal-date',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', SubscriptionUpdateRenewalDateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page_token?': 'string.uuid',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles/:cycle_id',
    sValidator(
      'param',
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        cycle_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from_usage_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_usage_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'subscription_id?': 'string.uuid',
        'subscription_cycle_id?': 'string.uuid',
        'page_token?': 'string.uuid',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-usages',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
        'idempotency-key': 'string',
      }),
    ),
    sValidator('json', SubscriptionUsageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      type({
        usage_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      type({
        usage_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      type({
        usage_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', SubscriptionUsageUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts',
    sValidator(
      'query',
      type({
        'currency?': type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'from_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PayoutStateSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts/:payout_id',
    sValidator(
      'param',
      type({
        payout_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/report-runs',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type(
            type(type(ReportRunSettlementReportSchema).and({ type: "'settlement_report'" })).or(
              type(ReportRunCustomReportSchema).and({ type: "'custom_report'" }),
            ),
          ).or(type(ReportRunPaymentsReportSchema).and({ type: "'payments_report'" })),
        ).or(type(ReportRunPayoutReportSchema).and({ type: "'payout_statement_report'" })),
      ).or(type(ReportRunIcppReportSchema).and({ type: "'icpp_fee_breakdown_report'" })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id',
    sValidator(
      'param',
      type({
        report_run_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id/file',
    sValidator(
      'param',
      type({
        report_run_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', WebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', WebhookUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:webhook_id/rotate-signing-secret',
    sValidator(
      'param',
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version':
          "'2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator(
      'json',
      type({
        'expiration_period?': type(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ).describe(
          'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/register',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        domain: type('string').describe(
          'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/unregister',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator(
      'json',
      type({
        domain: type('string').describe(
          'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
        ),
        reason: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A short explanation why you remove the domain.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/synchronous-webhooks',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/synchronous-webhooks',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', SynchronousWebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/synchronous-webhooks/:synchronous_webhook_id',
    sValidator(
      'param',
      type({
        synchronous_webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations',
    sValidator('query', type({ 'type?': "'online' | 'physical'" })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/locations',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', LocationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations/:location_id',
    sValidator(
      'param',
      type({
        location_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/locations/:location_id',
    sValidator(
      'param',
      type({
        location_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/locations/:location_id',
    sValidator(
      'param',
      type({
        location_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', LocationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/terminals',
    sValidator(
      'query',
      type({
        'operation_mode?': TerminalOperationModeSchema,
        'location_id?': type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payment-intents',
    sValidator(
      'param',
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    sValidator('json', PaymentIntentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment-intents/:payment_intent_id',
    sValidator('param', type({ payment_intent_id: PaymentIntentIdSchema })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment-intents/:payment_intent_id/cancel',
    sValidator('param', type({ payment_intent_id: PaymentIntentIdSchema })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
        'revolut-api-version?':
          "'2023-09-01' | '2024-05-01' | '2024-09-01' | '2025-10-16' | '2025-12-04' | '2026-03-12' | '2026-04-20' | '2026-08-17' | '2026-09-22' | '2026-10-06'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
