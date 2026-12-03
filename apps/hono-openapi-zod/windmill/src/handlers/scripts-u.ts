import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
        content: { 'text/plain': { schema: resolver(z.string()) } },
      },
    },
  }),
  validator('param', z.object({ workspace: z.string(), token: z.string(), path: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
