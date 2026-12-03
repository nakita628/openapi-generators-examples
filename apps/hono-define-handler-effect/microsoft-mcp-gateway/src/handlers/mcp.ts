import { Hono } from 'hono'
import { postMcpHandler } from '../routes'

export const mcpHandler = new Hono().post(
  '/mcp',
  postMcpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
