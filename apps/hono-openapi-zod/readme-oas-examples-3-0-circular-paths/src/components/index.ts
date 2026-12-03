import * as z from 'zod'

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'dateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

type OffsetType = { id?: string; rules?: z.infer<typeof RulesSchema> }

export const OffsetSchema: z.ZodType<OffsetType> = z
  .object({ id: z.string().exactOptional(), rules: z.lazy(() => RulesSchema).exactOptional() })
  .meta({ ref: 'offset' })

export type Offset = z.infer<typeof OffsetSchema>

type RulesType = { transitions?: z.infer<typeof OffsetTransitionSchema>[] }

export const RulesSchema: z.ZodType<RulesType> = z
  .object({ transitions: z.array(z.lazy(() => OffsetTransitionSchema)).exactOptional() })
  .meta({ ref: 'rules' })

export type Rules = z.infer<typeof RulesSchema>

type OffsetTransitionType = {
  dateTime?: string
  offsetAfter?: z.infer<typeof OffsetSchema>
  offsetBefore?: z.infer<typeof OffsetSchema>
}

export const OffsetTransitionSchema: z.ZodType<OffsetTransitionType> = z
  .object({
    dateTime: z.iso.datetime({ offset: true }).exactOptional(),
    offsetAfter: z.lazy(() => OffsetSchema).exactOptional(),
    offsetBefore: z.lazy(() => OffsetSchema).exactOptional(),
  })
  .meta({ ref: 'offsetTransition' })

export type OffsetTransition = z.infer<typeof OffsetTransitionSchema>

type SalesLineType = { stock?: z.infer<typeof ProductStockSchema> }

export const SalesLineSchema: z.ZodType<SalesLineType> = z
  .object({ stock: z.lazy(() => ProductStockSchema).exactOptional() })
  .meta({ ref: 'SalesLine' })

export type SalesLine = z.infer<typeof SalesLineSchema>

type ProductStockType = { test_param?: z.infer<typeof SalesLineSchema>[] }

export const ProductStockSchema: z.ZodType<ProductStockType> = z
  .object({ test_param: z.array(z.lazy(() => SalesLineSchema)).exactOptional() })
  .meta({ ref: 'ProductStock' })

export type ProductStock = z.infer<typeof ProductStockSchema>
