import { Hono } from 'hono'
import {
  allocationHandler,
  assetsHandler,
  cloudCostHandler,
  inferenceCostHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', allocationHandler)
  .route('/', assetsHandler)
  .route('/', cloudCostHandler)
  .route('/', inferenceCostHandler)

export default app
