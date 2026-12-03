import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

type OffsetType = { id?: string; rules?: z.infer<typeof RulesSchema> }

export const OffsetSchema: z.ZodType<OffsetType> = z.object({
  id: z.string().exactOptional(),
  rules: z.lazy(() => RulesSchema).exactOptional(),
})

export type Offset = z.infer<typeof OffsetSchema>

type RulesType = { transitions?: z.infer<typeof OffsetTransitionSchema>[] }

export const RulesSchema: z.ZodType<RulesType> = z.object({
  transitions: z.array(z.lazy(() => OffsetTransitionSchema)).exactOptional(),
})

export type Rules = z.infer<typeof RulesSchema>

type OffsetTransitionType = {
  dateTime?: string
  offsetAfter?: z.infer<typeof OffsetSchema>
  offsetBefore?: z.infer<typeof OffsetSchema>
}

export const OffsetTransitionSchema: z.ZodType<OffsetTransitionType> = z.object({
  dateTime: z.iso.datetime({ offset: true }).exactOptional(),
  offsetAfter: z.lazy(() => OffsetSchema).exactOptional(),
  offsetBefore: z.lazy(() => OffsetSchema).exactOptional(),
})

export type OffsetTransition = z.infer<typeof OffsetTransitionSchema>

type SalesLineType = { stock?: z.infer<typeof ProductStockSchema> }

export const SalesLineSchema: z.ZodType<SalesLineType> = z.object({
  stock: z.lazy(() => ProductStockSchema).exactOptional(),
})

export type SalesLine = z.infer<typeof SalesLineSchema>

type ProductStockType = { test_param?: z.infer<typeof SalesLineSchema>[] }

export const ProductStockSchema: z.ZodType<ProductStockType> = z.object({
  test_param: z.array(z.lazy(() => SalesLineSchema)).exactOptional(),
})

export type ProductStock = z.infer<typeof ProductStockSchema>

export const getAnythingHandler = defineHandler({
  response: z.object({
    dateTime: z.iso.datetime({ offset: true }).exactOptional(),
    offsetAfter: OffsetSchema.exactOptional(),
    offsetBefore: OffsetSchema.exactOptional(),
  }),
})

export const putAnythingHandler = defineHandler({
  header: z.object({
    content: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            stock: z
              .object({
                test_param: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(SalesLineSchema),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  response: z.union([z.array(SalesLineSchema), SalesLineSchema]),
})

export const postAnythingHandler = defineHandler({
  json: z.object({ circular: OffsetSchema.exactOptional() }),
})
