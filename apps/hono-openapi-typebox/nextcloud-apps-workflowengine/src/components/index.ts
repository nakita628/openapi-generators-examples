import { Type, type Static } from 'typebox'

export const OperatorSchema = Type.Union(
  [
    Type.Literal('is'),
    Type.Literal('in'),
    Type.Literal('match'),
    Type.Literal('less'),
    Type.Literal('greater'),
    Type.Literal('matchesIPv4'),
    Type.Literal('matchesIPv6'),
    Type.Literal('!is'),
    Type.Literal('!in'),
    Type.Literal('!match'),
    Type.Literal('!less'),
    Type.Literal('!greater'),
    Type.Literal('!matchesIPv4'),
    Type.Literal('!matchesIPv6'),
  ],
  { ref: 'Operator' },
)

export type Operator = Static<typeof OperatorSchema>

export const CheckSchema = Type.Object(
  { class: Type.String({ minLength: 1 }), value: Type.String(), operator: OperatorSchema },
  { ref: 'Check' },
)

export type Check = Static<typeof CheckSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const RuleSchema = Type.Object(
  {
    id: Type.Integer(),
    class: Type.String({ minLength: 1 }),
    name: Type.String(),
    checks: Type.Array(CheckSchema),
    operation: Type.String(),
    entity: Type.String({ minLength: 1 }),
    events: Type.Array(Type.String({ minLength: 1 })),
  },
  { ref: 'Rule' },
)

export type Rule = Static<typeof RuleSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
