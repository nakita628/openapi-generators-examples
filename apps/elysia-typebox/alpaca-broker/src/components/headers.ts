import { t } from 'elysia'

export const DeprecatedParamsHeaderSchema = t.String({
  example: '"deprecatedParam", "sort=legacy"',
})

export const IdempotencyReplayedHeaderSchema = t.Boolean({ example: true })

export const RatelimitLimitHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RatelimitRemainingHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const RatelimitResetHeaderSchema = t.Integer({ maximum: 9007199254740991 })
