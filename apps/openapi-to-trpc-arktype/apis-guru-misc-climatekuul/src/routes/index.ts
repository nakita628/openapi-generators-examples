import { initTRPC } from '@trpc/server'
import { airtravelCoordinatesRouter } from './airtravel-coordinates'
import { airtravelMultilegRouter } from './airtravel-multileg'
import { ecommerceDeliveryRouter } from './ecommerce-delivery'
import { requestApiKeyRouter } from './request-api-key'
import { roadDistanceRouter } from './road-distance'
import { urbanDeliveryRouter } from './urban-delivery'

const t = initTRPC.create()

export const appRouter = t.router({
  airtravelCoordinates: airtravelCoordinatesRouter,
  airtravelMultileg: airtravelMultilegRouter,
  ecommerceDelivery: ecommerceDeliveryRouter,
  requestApiKey: requestApiKeyRouter,
  roadDistance: roadDistanceRouter,
  urbanDelivery: urbanDeliveryRouter,
})
