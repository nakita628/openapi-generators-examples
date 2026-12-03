import { Hono } from 'hono'
import { v1betaHandler, v1betaEstimateCostScenarioHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1betaHandler).route('/', v1betaEstimateCostScenarioHandler)

export default app
