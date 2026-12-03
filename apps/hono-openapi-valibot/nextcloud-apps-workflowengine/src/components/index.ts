import * as v from 'valibot'

export const OperatorSchema = v.pipe(
  v.picklist([
    'is',
    'in',
    'match',
    'less',
    'greater',
    'matchesIPv4',
    'matchesIPv6',
    '!is',
    '!in',
    '!match',
    '!less',
    '!greater',
    '!matchesIPv4',
    '!matchesIPv6',
  ]),
  v.metadata({ ref: 'Operator' }),
)

export type Operator = v.InferOutput<typeof OperatorSchema>

export const CheckSchema = v.pipe(
  v.object({
    class: v.pipe(v.string(), v.minCodePoints(1)),
    value: v.string(),
    operator: OperatorSchema,
  }),
  v.metadata({ ref: 'Check' }),
)

export type Check = v.InferOutput<typeof CheckSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const RuleSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    class: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.string(),
    checks: v.array(CheckSchema),
    operation: v.string(),
    entity: v.pipe(v.string(), v.minCodePoints(1)),
    events: v.array(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  v.metadata({ ref: 'Rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
