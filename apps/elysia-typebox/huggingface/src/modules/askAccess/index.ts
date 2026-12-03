import { Elysia } from 'elysia'
import { AskAccessModel } from './model'

export const askAccess = new Elysia().post(
  '/:namespace/:repo/ask-access',
  ({ params, body }) => { throw new Error('Not implemented') },
  {
    params: AskAccessModel.postByNamespaceByRepoAskAccessParams,
    body: AskAccessModel.postByNamespaceByRepoAskAccessBody,
    response: { 303: AskAccessModel.postByNamespaceByRepoAskAccessResponse303 },
    detail: {
      tags: ['models'],
      summary: 'Request access',
      description:
        'Request access to a gated repository. The fields requested by repository card metadata (https://huggingface.co/docs/hub/en/models-gated#customize-requested-information)',
      operationId: 'postByNamespaceByRepoAskAccess',
    },
  },
)
