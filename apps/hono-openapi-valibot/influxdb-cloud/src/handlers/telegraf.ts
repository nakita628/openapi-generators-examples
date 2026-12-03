import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, TelegrafPluginsSchema } from '../components'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  describeRoute({
    operationId: 'GetTelegrafPlugins',
    tags: ['Telegraf Plugins'],
    summary: 'List all Telegraf plugins',
    responses: {
      '200': {
        description: 'A list of Telegraf plugins.',
        content: { 'application/json': { schema: resolver(TelegrafPluginsSchema) } },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ type: v.string() }))),
  validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
