import { t } from 'elysia'

export const TransactionIdParamsSchema = t.String({ minLength: 17, maxLength: 19 })

export const TransactionTypeParamsSchema = t.String()

export const TransactionStatusParamsSchema = t.String()

export const TransactionAmountParamsSchema = t.String()

export const TransactionCurrencyParamsSchema = t.String()

export const StartDateParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})

export const EndDateParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})

export const PaymentInstrumentTypeParamsSchema = t.String()

export const StoreIdParamsSchema = t.String()

export const TerminalIdParamsSchema = t.String()

export const FieldsParamsSchema = t.String({ default: 'transaction_info' })

export const BalanceAffectingRecordsOnlyParamsSchema = t.String({ default: 'Y' })

export const PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 500, default: 100 })

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 2147483647, default: 1 })

export const AsOfTimeParamsSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
})

export const CurrencyCodeParamsSchema = t.String({ minLength: 3, maxLength: 3 })
