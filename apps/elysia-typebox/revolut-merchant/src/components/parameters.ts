import { t } from 'elysia'
import {
  MerchantOrderExternalReferenceSchema,
  OrderStateSchema,
  PaymentIntentIdSchema,
  PayoutStateSchema,
  TerminalOperationModeSchema,
} from './schemas'

export const AuthorizationParamsSchema = t.String({
  example: 'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
})

export const RevolutApiTimestampParamsSchema = t.String({ example: '1783616701644' })

export const RevolutApiSignatureParamsSchema = t.String({
  example:
    'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
})

export const RevolutApiVersionParamsSchema = t.UnionEnum(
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
)

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 500, default: 100 })

export const FromParamsSchema = t.Date()

export const ToParamsSchema = t.Date()

export const CustomerIdQueryParamsSchema = t.String({ format: 'uuid' })

export const MerchantOrderDataReferenceParamsSchema = MerchantOrderExternalReferenceSchema

export const OrderStateQueryParamsSchema = t.Array(OrderStateSchema)

export const LocationIdQueryParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const OrderIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const RevolutApiVersionOptionalParamsSchema = t.UnionEnum(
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
)

export const IdempotencyKeyParamsSchema = t.String({ maxLength: 50 })

export const RevolutApiVersion20240901MinParamsSchema = t.UnionEnum(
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
)

export const PageTokenParamsSchema = t.String({ format: 'uuid' })

export const CustomerIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const OnlyMerchantParamsSchema = t.Boolean()

export const PaymentMethodIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const FromCreatedDateParamsSchema = t.Date()

export const ToCreatedDateParamsSchema = t.Date()

export const DisputeStateQueryParamsSchema = t.Array(
  t.UnionEnum(['needs_response', 'under_review', 'won', 'lost'], { default: undefined }),
)

export const PaymentIdQueryParamsSchema = t.Array(t.String({ format: 'uuid' }))

export const DisputeIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const ContentTypeParamsSchema = t.String()

export const PaymentIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const SubscriptionPlanIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const SubscriptionIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const CycleIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const FromUsageDateParamsSchema = t.Date()

export const ToUsageDateParamsSchema = t.Date()

export const SubscriptionIdQueryParamsSchema = t.String({ format: 'uuid' })

export const SubscriptionCycleIdQueryParamsSchema = t.String({ format: 'uuid' })

export const IdempotencyKeyRequiredParamsSchema = t.String()

export const UsageIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const PayoutStateQueryParamsSchema = t.Array(PayoutStateSchema)

export const PayoutIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const ReportRunIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const WebhookIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const SynchronousWebhookIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const LocationTypeParamsSchema = t.UnionEnum(['online', 'physical'], { default: undefined })

export const LocationIdParamsSchema = t.String({
  format: 'uuid',
  description: 'A UUID string, typically used to identify resources.',
})

export const OperationModeParamsSchema = TerminalOperationModeSchema

export const PaymentIntentIdParamsSchema = PaymentIntentIdSchema

export const RevolutRequestTimestampParamsSchema = t.String()

export const RevolutSignatureParamsSchema = t.String()
