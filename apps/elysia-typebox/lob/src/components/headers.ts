import { t } from 'elysia'

export const RatelimitLimitHeaderSchema = t.Integer({ maximum: 9007199254740991, example: 150 })

export const RatelimitRemainingHeaderSchema = t.Integer({ maximum: 9007199254740991, example: 100 })

export const RatelimitResetHeaderSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1528749846,
})
