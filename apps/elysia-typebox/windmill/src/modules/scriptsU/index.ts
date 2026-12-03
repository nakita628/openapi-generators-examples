import { Elysia, t } from 'elysia'
import { ScriptsUModel } from './model'

export const scriptsU = new Elysia().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ScriptsUModel.rawScriptByPathTokenedParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['script'],
      summary:
        'raw script by path with a token (mostly used by lsp to be used with import maps to resolve scripts)',
      operationId: 'rawScriptByPathTokened',
    },
  },
)
