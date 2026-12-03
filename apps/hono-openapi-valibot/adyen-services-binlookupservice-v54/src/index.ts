import { Hono } from 'hono'
import { getCostEstimateHandler, get3dsAvailabilityHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getCostEstimateHandler).route('/', get3dsAvailabilityHandler)

export default app
