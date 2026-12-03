import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  describeRoute({
    summary:
      'raw script by path with a token (mostly used by lsp to be used with import maps to resolve scripts)',
    operationId: 'rawScriptByPathTokened',
    tags: ['script'],
    responses: {
      '200': {
        description: 'script content',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ workspace: Schema.String, token: Schema.String, path: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
