import { Hono } from 'hono'
import { getHumanLoopsFlowDefinitionArnHandler } from '../routes'

export const humanLoopsFlowDefinitionArnHandler = new Hono().get(
  '/human-loops#FlowDefinitionArn',
  getHumanLoopsFlowDefinitionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
