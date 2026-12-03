import { t } from 'elysia'

export const OperatorSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CheckSchema = t.Object({
  class: t.String({ minLength: 1 }),
  value: t.String(),
  operator: OperatorSchema,
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const RuleSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  class: t.String({ minLength: 1 }),
  name: t.String(),
  checks: t.Array(CheckSchema),
  operation: t.String(),
  entity: t.String({ minLength: 1 }),
  events: t.Array(t.String({ minLength: 1 })),
})
