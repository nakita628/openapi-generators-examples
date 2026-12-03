import { Hono } from 'hono'
import { getPromptsSummaryInstanceIdHandler } from '../routes'

export const promptsSummaryHandler = new Hono().get(
  '/prompts-summary/:InstanceId',
  getPromptsSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
