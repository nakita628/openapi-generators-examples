import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'dateTime' })

export type DateTime = typeof DateTimeSchema.infer

export const OffsetSchema = scope({
  OffsetTransitionSchema: {
    'dateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'offsetAfter?': 'OffsetSchema',
    'offsetBefore?': 'OffsetSchema',
  },
  RulesSchema: { 'transitions?': 'OffsetTransitionSchema[]' },
  OffsetSchema: { 'id?': 'string', 'rules?': 'RulesSchema' },
})
  .export()
  .OffsetSchema.configure({ ref: 'offset' })

export type Offset = typeof OffsetSchema.infer

export const RulesSchema = scope({
  OffsetTransitionSchema: {
    'dateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'offsetAfter?': 'OffsetSchema',
    'offsetBefore?': 'OffsetSchema',
  },
  RulesSchema: { 'transitions?': 'OffsetTransitionSchema[]' },
  OffsetSchema: { 'id?': 'string', 'rules?': 'RulesSchema' },
})
  .export()
  .RulesSchema.configure({ ref: 'rules' })

export type Rules = typeof RulesSchema.infer

export const OffsetTransitionSchema = scope({
  OffsetTransitionSchema: {
    'dateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'offsetAfter?': 'OffsetSchema',
    'offsetBefore?': 'OffsetSchema',
  },
  RulesSchema: { 'transitions?': 'OffsetTransitionSchema[]' },
  OffsetSchema: { 'id?': 'string', 'rules?': 'RulesSchema' },
})
  .export()
  .OffsetTransitionSchema.configure({ ref: 'offsetTransition' })

export type OffsetTransition = typeof OffsetTransitionSchema.infer

export const SalesLineSchema = scope({
  SalesLineSchema: { 'stock?': 'ProductStockSchema' },
  ProductStockSchema: { 'test_param?': 'SalesLineSchema[]' },
})
  .export()
  .SalesLineSchema.configure({ ref: 'SalesLine' })

export type SalesLine = typeof SalesLineSchema.infer

export const ProductStockSchema = scope({
  SalesLineSchema: { 'stock?': 'ProductStockSchema' },
  ProductStockSchema: { 'test_param?': 'SalesLineSchema[]' },
})
  .export()
  .ProductStockSchema.configure({ ref: 'ProductStock' })

export type ProductStock = typeof ProductStockSchema.infer
