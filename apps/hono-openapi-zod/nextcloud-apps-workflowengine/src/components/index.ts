import * as z from 'zod'

export const OperatorSchema = z
  .enum([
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
  ])
  .meta({ ref: 'Operator' })

export type Operator = z.infer<typeof OperatorSchema>

export const CheckSchema = z
  .object({ class: z.string().min(1), value: z.string(), operator: OperatorSchema })
  .meta({ ref: 'Check' })

export type Check = z.infer<typeof CheckSchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const RuleSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    class: z.string().min(1),
    name: z.string(),
    checks: z.array(CheckSchema),
    operation: z.string(),
    entity: z.string().min(1),
    events: z.array(z.string().min(1)),
  })
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
