import { t } from 'elysia'

export const WebhookIdParamsSchema = t.String({ format: 'uuid' })

export const WebhookTimestampParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const WebhookSignatureParamsSchema = t.String()

export const EndingBeforeParamsSchema = t.String()

export const StartingAfterParamsSchema = t.String()

export const BeginTimeParamsSchema = t.Date()

export const EndTimeParamsSchema = t.Date()

export const AccountHolderTokenPathParamsSchema = t.String({ format: 'uuid' })

export const AccountHolderTokenParamsSchema = t.String({ format: 'uuid' })

export const DocumentTokenParamsSchema = t.String({ format: 'uuid' })

export const EntityTokenPathParamsSchema = t.String({ format: 'uuid' })

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 50 })

export const AccountTokenParamsSchema = t.String({ format: 'uuid' })

export const EndingBeforeParamsSchema = t.String({ format: 'uuid' })

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 50 })

export const StartingAfterParamsSchema = t.String({ format: 'uuid' })

export const AuthRuleTokenParamsSchema = t.String({ format: 'uuid' })

export const AuthRuleBacktestTokenParamsSchema = t.String({ format: 'uuid' })

export const CardProgramTokenPathParamsSchema = t.String({ format: 'uuid' })

export const IdempotencyKeyParamsSchema = t.String({ maxLength: 255 })

export const CardTokenParamsSchema = t.String({ format: 'uuid' })

export const FinancialTransactionTokenParamsSchema = t.String({ format: 'uuid' })

export const CardTokenDigitalWalletParamsSchema = t.String({ format: 'uuid' })

export const DisputeTokenParamsSchema = t.String({ format: 'uuid' })

export const DisputeEvidenceTokenParamsSchema = t.String({ format: 'uuid' })

export const EventSubscriptionTokenParamsSchema = t.String()

export const EventTokenParamsSchema = t.String()

export const FinancialAccountTokenParamsSchema = t.String({ format: 'uuid' })

export const TransactionTokenParamsSchema = t.String({ format: 'uuid' })

export const ParametersPageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 50 })

export const CaseTokenParamsSchema = t.String({ format: 'uuid' })

export const CommentTokenParamsSchema = t.String({ format: 'uuid' })

export const FileTokenParamsSchema = t.String({ format: 'uuid' })

export const QueueTokenParamsSchema = t.String({ format: 'uuid' })
