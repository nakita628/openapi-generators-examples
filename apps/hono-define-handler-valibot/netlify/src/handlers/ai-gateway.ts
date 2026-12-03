import { Hono } from 'hono'
import { getAiGatewayProvidersHandler } from '../routes'

export const aiGatewayHandler = new Hono().get(
  '/ai-gateway/providers',
  getAiGatewayProvidersHandler(async (c) => { throw new Error('Not implemented') }),
)
