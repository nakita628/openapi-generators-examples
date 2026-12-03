import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        customer_id: Type.Optional(Type.String({ format: 'uuid' })),
        merchant_order_data_reference: Type.Optional(MerchantOrderExternalReferenceSchema),
        state: Type.Optional(Type.Array(OrderStateSchema)),
        location_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'A UUID string, typically used to identify resources.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', OrderCreationV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', OrderUpdateV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/increment-authorisation',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', IncrementalAuthorisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/capture',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', OrderCaptureV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/refund',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
        'idempotency-key': Type.Optional(Type.String({ maxLength: 50 })),
      }),
    ),
    tbValidator('json', OrderRefundV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id/payments',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payments',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', SavedPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String({ format: 'uuid' })),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/customers',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', CustomerCreationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', CustomerUpdateV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        only_merchant: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
        payment_method_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
        payment_method_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({
        customer_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
        payment_method_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', PaymentMethodUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from_created_date: Type.Optional(Type.String({ format: 'date-time' })),
        to_created_date: Type.Optional(Type.String({ format: 'date-time' })),
        state: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('needs_response'),
              Type.Literal('under_review'),
              Type.Literal('won'),
              Type.Literal('lost'),
            ]),
          ),
        ),
        payment_id: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes/:dispute_id',
    tbValidator(
      'param',
      Type.Object({
        dispute_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/accept',
    tbValidator(
      'param',
      Type.Object({
        dispute_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/evidences',
    tbValidator(
      'param',
      Type.Object({
        dispute_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
        'content-type': Type.String(),
      }),
    ),
    tbValidator('form', DisputeEvidenceCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/challenge',
    tbValidator(
      'param',
      Type.Object({
        dispute_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', DisputeChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payments/:payment_id',
    tbValidator(
      'param',
      Type.Object({
        payment_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        page_token: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-plans',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', SubscriptionPlanCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans/:subscription_plan_id',
    tbValidator(
      'param',
      Type.Object({
        subscription_plan_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        external_reference: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
        'idempotency-key': Type.Optional(Type.String({ maxLength: 50 })),
      }),
    ),
    tbValidator('json', SubscriptionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscriptions/:subscription_id',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-plan',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', SubscriptionChangePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-renewal-date',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', SubscriptionUpdateRenewalDateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        page_token: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles/:cycle_id',
    tbValidator(
      'param',
      Type.Object({
        subscription_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
        cycle_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from_usage_date: Type.Optional(Type.String({ format: 'date-time' })),
        to_usage_date: Type.Optional(Type.String({ format: 'date-time' })),
        subscription_id: Type.Optional(Type.String({ format: 'uuid' })),
        subscription_cycle_id: Type.Optional(Type.String({ format: 'uuid' })),
        page_token: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-usages',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
        'idempotency-key': Type.String(),
      }),
    ),
    tbValidator('json', SubscriptionUsageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages/:usage_id',
    tbValidator(
      'param',
      Type.Object({
        usage_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/subscription-usages/:usage_id',
    tbValidator(
      'param',
      Type.Object({
        usage_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscription-usages/:usage_id',
    tbValidator(
      'param',
      Type.Object({
        usage_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', SubscriptionUsageUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.String({ minLength: 3, maxLength: 3 })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from_created_date: Type.Optional(Type.String({ format: 'date-time' })),
        to_created_date: Type.Optional(Type.String({ format: 'date-time' })),
        state: Type.Optional(Type.Array(PayoutStateSchema)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts/:payout_id',
    tbValidator(
      'param',
      Type.Object({
        payout_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2023-09-01'),
            Type.Literal('2024-05-01'),
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/report-runs',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          ReportRunSettlementReportSchema,
          Type.Object({ type: Type.Literal('settlement_report') }),
        ]),
        Type.Intersect([
          ReportRunCustomReportSchema,
          Type.Object({ type: Type.Literal('custom_report') }),
        ]),
        Type.Intersect([
          ReportRunPaymentsReportSchema,
          Type.Object({ type: Type.Literal('payments_report') }),
        ]),
        Type.Intersect([
          ReportRunPayoutReportSchema,
          Type.Object({ type: Type.Literal('payout_statement_report') }),
        ]),
        Type.Intersect([
          ReportRunIcppReportSchema,
          Type.Object({ type: Type.Literal('icpp_fee_breakdown_report') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id',
    tbValidator(
      'param',
      Type.Object({
        report_run_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id/file',
    tbValidator(
      'param',
      Type.Object({
        report_run_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', WebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:webhook_id',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator('json', WebhookUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:webhook_id/rotate-signing-secret',
    tbValidator(
      'param',
      Type.Object({
        webhook_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Union(
          [
            Type.Literal('2024-09-01'),
            Type.Literal('2025-10-16'),
            Type.Literal('2025-12-04'),
            Type.Literal('2026-03-12'),
            Type.Literal('2026-04-20'),
            Type.Literal('2026-08-17'),
            Type.Literal('2026-09-22'),
            Type.Literal('2026-10-06'),
          ],
          { examples: ['2026-10-06'] },
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        expiration_period: Type.Optional(
          Type.String({
            description:
              'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
            examples: ['PT5H30M'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/register',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        domain: Type.String({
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
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        domain: Type.String({
          description:
            'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
          examples: ['revolut.com'],
        }),
        reason: Type.String({
          maxLength: 1024,
          description: 'A short explanation why you remove the domain.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/synchronous-webhooks',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/synchronous-webhooks',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', SynchronousWebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/synchronous-webhooks/:synchronous_webhook_id',
    tbValidator(
      'param',
      Type.Object({
        synchronous_webhook_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('online'), Type.Literal('physical')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/locations',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', LocationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        location_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        location_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        location_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', LocationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/terminals',
    tbValidator(
      'query',
      Type.Object({
        operation_mode: Type.Optional(TerminalOperationModeSchema),
        location_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'A UUID string, typically used to identify resources.',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payment-intents',
    tbValidator(
      'param',
      Type.Object({
        order_id: Type.String({
          format: 'uuid',
          description: 'A UUID string, typically used to identify resources.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    tbValidator('json', PaymentIntentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment-intents/:payment_intent_id',
    tbValidator('param', Type.Object({ payment_intent_id: PaymentIntentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment-intents/:payment_intent_id/cancel',
    tbValidator('param', Type.Object({ payment_intent_id: PaymentIntentIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
        'revolut-api-version': Type.Optional(
          Type.Union(
            [
              Type.Literal('2023-09-01'),
              Type.Literal('2024-05-01'),
              Type.Literal('2024-09-01'),
              Type.Literal('2025-10-16'),
              Type.Literal('2025-12-04'),
              Type.Literal('2026-03-12'),
              Type.Literal('2026-04-20'),
              Type.Literal('2026-08-17'),
              Type.Literal('2026-09-22'),
              Type.Literal('2026-10-06'),
            ],
            { examples: ['2026-10-06'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
