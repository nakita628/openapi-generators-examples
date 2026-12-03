import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  validator('param', type({ workspace: 'string', token: 'string', path: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
