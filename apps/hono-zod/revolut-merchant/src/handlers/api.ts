import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        customer_id: z.uuid().exactOptional(),
        merchant_order_data_reference: MerchantOrderExternalReferenceSchema.exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OrderStateSchema),
          )
          .exactOptional(),
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', OrderCreationV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/orders/:order_id',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', OrderUpdateV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/increment-authorisation',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', IncrementalAuthorisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/capture',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', OrderCaptureV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/cancel',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/refund',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
        'idempotency-key': z.string().max(50).exactOptional(),
      }),
    ),
    sValidator('json', OrderRefundV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id/payments',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payments',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SavedPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        page_token: z.uuid().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/customers',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', CustomerCreationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', CustomerUpdateV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator('query', z.object({ only_merchant: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        payment_method_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        payment_method_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      z.object({
        customer_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        payment_method_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', PaymentMethodUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        from_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['needs_response', 'under_review', 'won', 'lost'])),
          )
          .exactOptional(),
        payment_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes/:dispute_id',
    sValidator(
      'param',
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/accept',
    sValidator(
      'param',
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/evidences',
    sValidator(
      'param',
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
        'content-type': z.string(),
      }),
    ),
    sValidator('form', DisputeEvidenceCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/challenge',
    sValidator(
      'param',
      z.object({
        dispute_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', DisputeChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payments/:payment_id',
    sValidator(
      'param',
      z.object({
        payment_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-plans',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', SubscriptionPlanCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans/:subscription_plan_id',
    sValidator(
      'param',
      z.object({
        subscription_plan_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        external_reference: z.string().exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
        'idempotency-key': z.string().max(50).exactOptional(),
      }),
    ),
    sValidator('json', SubscriptionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscriptions/:subscription_id',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/cancel',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-plan',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', SubscriptionChangePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-renewal-date',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', SubscriptionUpdateRenewalDateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles/:cycle_id',
    sValidator(
      'param',
      z.object({
        subscription_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
        cycle_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        from_usage_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_usage_date: z.iso.datetime({ offset: true }).exactOptional(),
        subscription_id: z.uuid().exactOptional(),
        subscription_cycle_id: z.uuid().exactOptional(),
        page_token: z.uuid().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-usages',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
        'idempotency-key': z.string(),
      }),
    ),
    sValidator('json', SubscriptionUsageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      z.object({
        usage_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      z.object({
        usage_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      z.object({
        usage_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', SubscriptionUsageUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts',
    sValidator(
      'query',
      z.object({
        currency: z.string().length(3).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        from_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_created_date: z.iso.datetime({ offset: true }).exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PayoutStateSchema),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts/:payout_id',
    sValidator(
      'param',
      z.object({
        payout_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/report-runs',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.intersection(
          ReportRunSettlementReportSchema,
          z.object({ type: z.literal('settlement_report') }),
        ),
        z.intersection(ReportRunCustomReportSchema, z.object({ type: z.literal('custom_report') })),
        z.intersection(
          ReportRunPaymentsReportSchema,
          z.object({ type: z.literal('payments_report') }),
        ),
        z.intersection(
          ReportRunPayoutReportSchema,
          z.object({ type: z.literal('payout_statement_report') }),
        ),
        z.intersection(
          ReportRunIcppReportSchema,
          z.object({ type: z.literal('icpp_fee_breakdown_report') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id',
    sValidator(
      'param',
      z.object({
        report_run_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id/file',
    sValidator(
      'param',
      z.object({
        report_run_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', WebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator('json', WebhookUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:webhook_id/rotate-signing-secret',
    sValidator(
      'param',
      z.object({
        webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        expiration_period: z.iso
          .duration()
          .meta({
            description:
              'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
            examples: ['PT5H30M'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/register',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        domain: z
          .string()
          .meta({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            examples: ['revolut.com'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/unregister',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        domain: z
          .string()
          .meta({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            examples: ['revolut.com'],
          }),
        reason: z
          .string()
          .max(1024)
          .meta({ description: 'A short explanation why you remove the domain.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/synchronous-webhooks',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/synchronous-webhooks',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', SynchronousWebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/synchronous-webhooks/:synchronous_webhook_id',
    sValidator(
      'param',
      z.object({
        synchronous_webhook_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations',
    sValidator('query', z.object({ type: z.enum(['online', 'physical']).exactOptional() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/locations',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LocationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations/:location_id',
    sValidator(
      'param',
      z.object({
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/locations/:location_id',
    sValidator(
      'param',
      z.object({
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/locations/:location_id',
    sValidator(
      'param',
      z.object({
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', LocationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/terminals',
    sValidator(
      'query',
      z.object({
        operation_mode: TerminalOperationModeSchema.exactOptional(),
        location_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payment-intents',
    sValidator(
      'param',
      z.object({
        order_id: z
          .uuid()
          .meta({ description: 'A UUID string, typically used to identify resources.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PaymentIntentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment-intents/:payment_intent_id',
    sValidator('param', z.object({ payment_intent_id: PaymentIntentIdSchema })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment-intents/:payment_intent_id/cancel',
    sValidator('param', z.object({ payment_intent_id: PaymentIntentIdSchema })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
        'revolut-api-version': z
          .enum([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ])
          .meta({ examples: ['2026-10-06'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
