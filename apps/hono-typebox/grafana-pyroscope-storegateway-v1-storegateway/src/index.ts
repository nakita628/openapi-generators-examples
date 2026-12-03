import { Hono } from 'hono'
import { storegatewayV1StoreGatewayServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', storegatewayV1StoreGatewayServiceHandler)

export default app
