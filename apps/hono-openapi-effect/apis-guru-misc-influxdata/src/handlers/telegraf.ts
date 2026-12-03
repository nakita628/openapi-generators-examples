import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, TelegrafPluginsSchema } from '../components'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  describeRoute({
    operationId: 'GetTelegrafPlugins',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TelegrafPluginsSchema)),
          },
        },
        description: 'A list of Telegraf plugins.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'List all Telegraf plugins',
    tags: ['Telegraf Plugins'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
