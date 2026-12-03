import { initTRPC } from '@trpc/server'
import { productRouter } from './product'
import { productSummaryRouter } from './product-summary'

const t = initTRPC.create()

export const appRouter = t.router({ product: productRouter, productSummary: productSummaryRouter })
