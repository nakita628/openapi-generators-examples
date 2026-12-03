import { t, type UnwrapSchema } from 'elysia'
import {
  LocationSchema,
  PaymentRetrievalSchema,
  PayoutSchema,
  ReportRunCustomReportSchema,
  ReportRunIcppReportSchema,
  ReportRunPaymentsReportSchema,
  ReportRunPayoutReportSchema,
  ReportRunSettlementReportSchema,
  SynchronousWebhookSchema,
} from '../../components/schemas'

export const ApiModel = {
  retrieveOrderListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    customer_id: t.Optional(t.String({ format: 'uuid' })),
    merchant_order_data_reference: t.Optional(
      t.String({
        title: 'Merchant-Order-External-Reference',
        description:
          'Merchant order ID for external reference.\n\nUse this field to set the ID that your own system can use to easily track orders.',
      }),
    ),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['pending', 'processing', 'authorised', 'completed', 'cancelled', 'failed'], {
          example: 'authorised',
          title: 'Order-State',
          description:
            'The state of the order in its lifecycle.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Order created, awaiting payment |\n| `processing` | Payment is being processed |\n| `authorised` | Payment authorised but not yet captured (for manual capture) |\n| `completed` | Payment successfully captured and settled |\n| `cancelled` | Order was cancelled |\n| `failed` | Payment failed |\n\n:::info\nFor more information, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle)\n:::',
          default: undefined,
        }),
      ),
    ),
    location_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'A UUID string, typically used to identify resources.',
      }),
    ),
  }),
  retrieveOrderListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveOrderParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updateOrderParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  incrementOrderAuthorisationParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  incrementOrderAuthorisationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  captureOrderParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  captureOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  cancelOrderParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  cancelOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
  refundOrderParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  refundOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
    'idempotency-key': t.Optional(t.String({ maxLength: 50 })),
  }),
  retrievePaymentListParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrievePaymentListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrievePaymentListResponse200: t.Array(PaymentRetrievalSchema),
  payOrderParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  payOrderHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  payOrderResponse400: t.Object({
    errorId: t.Optional(
      t.String({
        description:
          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
      }),
    ),
    timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The date and time the error happened.',
      }),
    ),
  }),
  payOrderResponse404: t.Object({
    errorId: t.Optional(
      t.String({
        description:
          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
      }),
    ),
    timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The date and time the error happened.',
      }),
    ),
    code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  retrieveCustomerListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    page_token: t.Optional(t.String({ format: 'uuid' })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
  }),
  retrieveCustomerListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createCustomerHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveCustomerParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveCustomerHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  deleteCustomerParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  deleteCustomerHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updateCustomerParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateCustomerHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrievePaymentMethodListParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrievePaymentMethodListQuery: t.Object({ only_merchant: t.Optional(t.Boolean()) }),
  retrievePaymentMethodListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrievePaymentMethodParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
    payment_method_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrievePaymentMethodHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  deletePaymentMethodParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
    payment_method_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  deletePaymentMethodHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updatePaymentMethodParams: t.Object({
    customer_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
    payment_method_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updatePaymentMethodHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveDisputeListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    from_created_date: t.Optional(t.Date()),
    to_created_date: t.Optional(t.Date()),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['needs_response', 'under_review', 'won', 'lost'], { default: undefined }),
      ),
    ),
    payment_id: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  retrieveDisputeListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveDisputeParams: t.Object({
    dispute_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveDisputeHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  acceptDisputeParams: t.Object({
    dispute_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  acceptDisputeHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  uploadDisputeEvidenceParams: t.Object({
    dispute_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  uploadDisputeEvidenceHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
    'content-type': t.String(),
  }),
  uploadDisputeEvidenceBody: t.Form(
    {
      file: t.File({
        description:
          'The single evidence file to upload, sent as a multipart form part named `file`.\n\nThe part must include a `Content-Type` header specifying the media type of the file. Allowed types: `application/pdf`, `image/png`, `image/jpeg`.\n\nMaximum file size: `10MB`.',
      }),
    },
    {
      title: 'Dispute-Evidence-Creation',
      description: 'Request body for uploading a single piece of dispute evidence.',
    },
  ),
  challengeDisputeParams: t.Object({
    dispute_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  challengeDisputeHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrievePaymentDetailsParams: t.Object({
    payment_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrievePaymentDetailsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
  retrievePaymentDetailsResponse400: t.Object({
    errorId: t.Optional(
      t.String({
        description:
          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
      }),
    ),
    timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The date and time the error happened.',
      }),
    ),
  }),
  retrievePaymentDetailsResponse404: t.Object({
    errorId: t.Optional(
      t.String({
        description:
          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
      }),
    ),
    timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The date and time the error happened.',
      }),
    ),
    code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  retrieveSubscriptionPlanListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    page_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  retrieveSubscriptionPlanListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createSubscriptionPlanHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveSubscriptionPlanParams: t.Object({
    subscription_plan_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveSubscriptionPlanHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveSubscriptionListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    external_reference: t.Optional(t.String()),
    page_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  retrieveSubscriptionListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createSubscriptionHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
    'idempotency-key': t.Optional(t.String({ maxLength: 50 })),
  }),
  retrieveSubscriptionParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveSubscriptionHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updateSubscriptionParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateSubscriptionHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  cancelSubscriptionParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  cancelSubscriptionHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  changeSubscriptionPlanParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  changeSubscriptionPlanHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updateSubscriptionRenewalDateParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateSubscriptionRenewalDateHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveSubscriptionCycleListParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveSubscriptionCycleListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    page_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  retrieveSubscriptionCycleListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveSubscriptionCycleParams: t.Object({
    subscription_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
    cycle_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveSubscriptionCycleHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveSubscriptionUsageListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    from_usage_date: t.Optional(t.Date()),
    to_usage_date: t.Optional(t.Date()),
    subscription_id: t.Optional(t.String({ format: 'uuid' })),
    subscription_cycle_id: t.Optional(t.String({ format: 'uuid' })),
    page_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  retrieveSubscriptionUsageListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createSubscriptionUsageHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
    'idempotency-key': t.String(),
  }),
  retrieveSubscriptionUsageParams: t.Object({
    usage_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveSubscriptionUsageHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  deleteSubscriptionUsageParams: t.Object({
    usage_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  deleteSubscriptionUsageHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updateSubscriptionUsageParams: t.Object({
    usage_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateSubscriptionUsageHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrievePayoutListQuery: t.Object({
    currency: t.Optional(t.String({ minLength: 3, maxLength: 3 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    from_created_date: t.Optional(t.Date()),
    to_created_date: t.Optional(t.Date()),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['processing', 'completed', 'failed'], {
          title: 'Payout-State',
          description: 'The state of the payout.',
          default: undefined,
        }),
      ),
    ),
  }),
  retrievePayoutListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrievePayoutListResponse201: t.Array(PayoutSchema),
  retrievePayoutParams: t.Object({
    payout_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrievePayoutHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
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
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createReportRunHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  createReportRunBody: t.Union([
    ReportRunSettlementReportSchema,
    ReportRunCustomReportSchema,
    ReportRunPaymentsReportSchema,
    ReportRunPayoutReportSchema,
    ReportRunIcppReportSchema,
  ]),
  retrieveReportRunParams: t.Object({
    report_run_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveReportRunHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  downloadReportFileParams: t.Object({
    report_run_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  downloadReportFileHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrieveWebhookListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  createWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  retrieveWebhookParams: t.Object({
    webhook_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  deleteWebhookParams: t.Object({
    webhook_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  deleteWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  updateWebhookParams: t.Object({
    webhook_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  rotateWebhookSigningSecretParams: t.Object({
    webhook_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  rotateWebhookSigningSecretHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.UnionEnum(
      [
        '2024-09-01',
        '2025-10-16',
        '2025-12-04',
        '2026-03-12',
        '2026-04-20',
        '2026-08-17',
        '2026-09-22',
        '2026-10-06',
      ],
      { example: '2026-10-06', default: undefined },
    ),
  }),
  rotateWebhookSigningSecretBody: t.Object({
    expiration_period: t.Optional(
      t.String({
        format: 'duration',
        example: 'PT5H30M',
        description:
          'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
      }),
    ),
  }),
  registerDomainApplePayHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  registerDomainApplePayBody: t.Object({
    domain: t.String({
      example: 'revolut.com',
      description:
        'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
    }),
  }),
  unregisterDomainApplePayHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
  unregisterDomainApplePayBody: t.Object({
    domain: t.String({
      example: 'revolut.com',
      description:
        'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
    }),
    reason: t.String({
      maxLength: 1024,
      description: 'A short explanation why you remove the domain.',
    }),
  }),
  retrieveSynchronousWebhookListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrieveSynchronousWebhookListResponse200: t.Array(SynchronousWebhookSchema),
  registerAddressValidationEndpointHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  deleteSynchronousWebhookParams: t.Object({
    synchronous_webhook_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  deleteSynchronousWebhookHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrieveLocationListQuery: t.Object({
    type: t.Optional(t.UnionEnum(['online', 'physical'], { default: undefined })),
  }),
  retrieveLocationListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrieveLocationListResponse200: t.Array(LocationSchema),
  createLocationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrieveLocationParams: t.Object({
    location_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  retrieveLocationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  deleteLocationParams: t.Object({
    location_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  deleteLocationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateLocationParams: t.Object({
    location_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  updateLocationHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  retrieveTerminalListQuery: t.Object({
    operation_mode: t.Optional(
      t.UnionEnum(['pos', 'payment_acceptance'], {
        title: 'Terminal-Operation-Mode',
        description:
          'The operation mode of the terminal.\n\n  | Value | Description |\n|-------|-------------|\n| `pos` | Returns only terminals in Pay at Counter mode |\n| `payment_acceptance` | Returns only terminals in standard checkout mode |',
        default: undefined,
      }),
    ),
    location_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'A UUID string, typically used to identify resources.',
      }),
    ),
  }),
  retrieveTerminalListHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
  createPaymentIntentParams: t.Object({
    order_id: t.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  }),
  createPaymentIntentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
  retrievePaymentIntentParams: t.Object({
    payment_intent_id: t.String({
      format: 'uuid',
      title: 'Payment-Intent-Id',
      description: 'The unique identifier of the payment intent.',
    }),
  }),
  retrievePaymentIntentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
  cancelPaymentIntentParams: t.Object({
    payment_intent_id: t.String({
      format: 'uuid',
      title: 'Payment-Intent-Id',
      description: 'The unique identifier of the payment intent.',
    }),
  }),
  cancelPaymentIntentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
    'revolut-api-version': t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: '2026-10-06', default: undefined },
      ),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
