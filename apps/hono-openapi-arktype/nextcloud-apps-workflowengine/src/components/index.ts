import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OperatorSchema = type(
  "'is' | 'in' | 'match' | 'less' | 'greater' | 'matchesIPv4' | 'matchesIPv6' | '!is' | '!in' | '!match' | '!less' | '!greater' | '!matchesIPv4' | '!matchesIPv6'",
).configure({ ref: 'Operator' })

export type Operator = typeof OperatorSchema.infer

export const CheckSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'string',
  operator: OperatorSchema,
}).configure({ ref: 'Check' })

export type Check = typeof CheckSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const RuleSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: 'string',
  checks: type(CheckSchema).array(),
  operation: 'string',
  entity: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  events: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'Rule' })

export type Rule = typeof RuleSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
