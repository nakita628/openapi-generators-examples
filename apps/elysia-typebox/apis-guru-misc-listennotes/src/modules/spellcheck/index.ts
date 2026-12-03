import { Elysia, t } from 'elysia'
import { SpellCheckResponseSchema } from '../../components/schemas'
import { SpellcheckModel } from './model'

export const spellcheck = new Elysia()
  .model({ SpellCheckResponse: SpellCheckResponseSchema })
  .get('/spellcheck', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SpellcheckModel.spellcheckQuery,
    headers: SpellcheckModel.spellcheckHeaders,
    response: {
      200: 'SpellCheckResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Search API'],
      summary: 'Spell check on a search term',
      description:
        'Suggest a list of words that correct the spelling errors of a search term. This endpoint is available only in the PRO/ENTERPRISE plan.',
      operationId: 'spellcheck',
    },
  })
