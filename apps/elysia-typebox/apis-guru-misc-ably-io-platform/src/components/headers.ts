import { t } from 'elysia'

export const ErrorCodeHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const ErrorMessageHeaderSchema = t.String()

export const LinkHeaderSchema = t.String({
  pattern:
    '(<(.*)?>; rel=\\"(first|current|last)?\\",)*(<(.*)?>; rel=\\"(first|current|last)?\\")+',
})

export const ServerIdHeaderSchema = t.String()
