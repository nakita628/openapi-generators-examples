import { Hono } from 'hono'
import { postDeploymentsDeploymentIdChatCompletionsHandler } from '../routes'

export const deploymentsHandler = new Hono().post(
  '/deployments/:deployment-id/chat/completions',
  postDeploymentsDeploymentIdChatCompletionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
