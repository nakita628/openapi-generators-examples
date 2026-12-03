import { initTRPC } from '@trpc/server'
import { ecommerceRouter } from './ecommerce'

const t = initTRPC.create()

export const appRouter = t.router({ ecommerce: ecommerceRouter })
