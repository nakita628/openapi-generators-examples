import { Hono } from 'hono'
import { humanLoopsHandler, humanLoopsFlowDefinitionArnHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', humanLoopsHandler).route('/', humanLoopsFlowDefinitionArnHandler)

export default app
