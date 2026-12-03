import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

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
}).export().OffsetSchema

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
}).export().RulesSchema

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
}).export().OffsetTransitionSchema

export type OffsetTransition = typeof OffsetTransitionSchema.infer

export const SalesLineSchema = scope({
  SalesLineSchema: { 'stock?': 'ProductStockSchema' },
  ProductStockSchema: { 'test_param?': 'SalesLineSchema[]' },
}).export().SalesLineSchema

export type SalesLine = typeof SalesLineSchema.infer

export const ProductStockSchema = scope({
  SalesLineSchema: { 'stock?': 'ProductStockSchema' },
  ProductStockSchema: { 'test_param?': 'SalesLineSchema[]' },
}).export().ProductStockSchema

export type ProductStock = typeof ProductStockSchema.infer

export const getAnythingHandler = defineHandler({
  response: {
    '~standard': type({
      'dateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'offsetAfter?': OffsetSchema,
      'offsetBefore?': OffsetSchema,
    })['~standard'],
  },
})

export const putAnythingHandler = defineHandler({
  header: {
    '~standard': type({
      'content?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'stock?': type({
              'test_param?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SalesLineSchema).array(),
              ),
            }),
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(type(SalesLineSchema).array()).or(SalesLineSchema)['~standard'] },
})

export const postAnythingHandler = defineHandler({
  json: { '~standard': type({ 'circular?': OffsetSchema })['~standard'] },
})
