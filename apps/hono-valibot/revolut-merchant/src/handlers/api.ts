import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        merchant_order_data_reference: v.optional(MerchantOrderExternalReferenceSchema),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OrderStateSchema),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A UUID string, typically used to identify resources.'),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', OrderCreationV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/orders/:order_id',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', OrderUpdateV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/increment-authorisation',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', IncrementalAuthorisationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/capture',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', OrderCaptureV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/cancel',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/refund',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
        'idempotency-key': v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      }),
    ),
    sValidator('json', OrderRefundV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id/payments',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payments',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator('json', SavedPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/customers',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', CustomerCreationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', CustomerUpdateV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          only_merchant: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      v.object({
        customer_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', PaymentMethodUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        from_created_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_created_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['needs_response', 'under_review', 'won', 'lost'])),
          ),
        ),
        payment_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes/:dispute_id',
    sValidator(
      'param',
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/accept',
    sValidator(
      'param',
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/evidences',
    sValidator(
      'param',
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
        'content-type': v.string(),
      }),
    ),
    sValidator('form', DisputeEvidenceCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/challenge',
    sValidator(
      'param',
      v.object({
        dispute_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', DisputeChallengeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payments/:payment_id',
    sValidator(
      'param',
      v.object({
        payment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-plans',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionPlanCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans/:subscription_plan_id',
    sValidator(
      'param',
      v.object({
        subscription_plan_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        external_reference: v.optional(v.string()),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
        'idempotency-key': v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      }),
    ),
    sValidator('json', SubscriptionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscriptions/:subscription_id',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/cancel',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-plan',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionChangePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-renewal-date',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionUpdateRenewalDateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles/:cycle_id',
    sValidator(
      'param',
      v.object({
        subscription_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
        cycle_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        from_usage_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_usage_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        subscription_cycle_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-usages',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
        'idempotency-key': v.string(),
      }),
    ),
    sValidator('json', SubscriptionUsageCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      v.object({
        usage_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      v.object({
        usage_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscription-usages/:usage_id',
    sValidator(
      'param',
      v.object({
        usage_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionUsageUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts',
    sValidator(
      'query',
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.codePoints(3)),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          from_created_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_created_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          state: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PayoutStateSchema),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts/:payout_id',
    sValidator(
      'param',
      v.object({
        payout_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/report-runs',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.intersect([
          ReportRunSettlementReportSchema,
          v.object({ type: v.literal('settlement_report') }),
        ]),
        v.intersect([ReportRunCustomReportSchema, v.object({ type: v.literal('custom_report') })]),
        v.intersect([
          ReportRunPaymentsReportSchema,
          v.object({ type: v.literal('payments_report') }),
        ]),
        v.intersect([
          ReportRunPayoutReportSchema,
          v.object({ type: v.literal('payout_statement_report') }),
        ]),
        v.intersect([
          ReportRunIcppReportSchema,
          v.object({ type: v.literal('icpp_fee_breakdown_report') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id',
    sValidator(
      'param',
      v.object({
        report_run_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id/file',
    sValidator(
      'param',
      v.object({
        report_run_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', WebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:webhook_id',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator('json', WebhookUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:webhook_id/rotate-signing-secret',
    sValidator(
      'param',
      v.object({
        webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.pipe(
          v.picklist([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]),
          v.metadata({ examples: ['2026-10-06'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          expiration_period: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.description(
              'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
            ),
            v.metadata({ examples: ['PT5H30M'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/register',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description(
            'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
          ),
          v.metadata({ examples: ['revolut.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/unregister',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description(
            'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
          ),
          v.metadata({ examples: ['revolut.com'] }),
        ),
        reason: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('A short explanation why you remove the domain.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/synchronous-webhooks',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/synchronous-webhooks',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator('json', SynchronousWebhookCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/synchronous-webhooks/:synchronous_webhook_id',
    sValidator(
      'param',
      v.object({
        synchronous_webhook_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations',
    sValidator('query', v.partial(v.object({ type: v.picklist(['online', 'physical']) }))),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/locations',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator('json', LocationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations/:location_id',
    sValidator(
      'param',
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/locations/:location_id',
    sValidator(
      'param',
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/locations/:location_id',
    sValidator(
      'param',
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator('json', LocationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/terminals',
    sValidator(
      'query',
      v.partial(
        v.object({
          operation_mode: TerminalOperationModeSchema,
          location_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A UUID string, typically used to identify resources.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payment-intents',
    sValidator(
      'param',
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('A UUID string, typically used to identify resources.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    sValidator('json', PaymentIntentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment-intents/:payment_intent_id',
    sValidator('param', v.object({ payment_intent_id: PaymentIntentIdSchema })),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment-intents/:payment_intent_id/cancel',
    sValidator('param', v.object({ payment_intent_id: PaymentIntentIdSchema })),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
        'revolut-api-version': v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['2026-10-06'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
