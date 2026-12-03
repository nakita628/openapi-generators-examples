import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
  }),
  validator('param', v.object({ workspace: v.string(), token: v.string(), path: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
