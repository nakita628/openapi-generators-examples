import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, TelegrafPluginsSchema } from '../components'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  describeRoute({
    operationId: 'GetTelegrafPlugins',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TelegrafPluginsSchema) } },
        description: 'A list of Telegraf plugins.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'List all Telegraf plugins',
    tags: ['Telegraf Plugins'],
  }),
  validator('query', z.object({ type: z.string().exactOptional() })),
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
