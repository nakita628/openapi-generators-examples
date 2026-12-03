import { Elysia, t } from 'elysia'
import { AliasesModel } from './model'

export const aliases = new Elysia().patch(
  '/aliases/:id/protection-bypass',
  ({ params, query, body }) => { throw new Error('Not implemented') },
  {
    params: AliasesModel.patchUrlProtectionBypassParams,
    query: AliasesModel.patchUrlProtectionBypassQuery,
    body: AliasesModel.patchUrlProtectionBypassBody,
    response: {
      200: AliasesModel.patchUrlProtectionBypassResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      428: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'Update the protection bypass for a URL',
      description:
        'Update the protection bypass for the alias or deployment URL (used for user access & comment access for deployments). Used as shareable links and user scoped access for Vercel Authentication and also to allow external (logged in) people to comment on previews for Preview Comments (next-live-mode).',
      operationId: 'patchUrlProtectionBypass',
      security: [{ bearerToken: [] }],
    },
  },
)
