import { Hono } from 'hono'
import { capabilitiesV1FeatureFlagsServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', capabilitiesV1FeatureFlagsServiceHandler)

export default app
