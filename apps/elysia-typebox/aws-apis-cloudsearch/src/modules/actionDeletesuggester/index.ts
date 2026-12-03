import { Elysia, t } from 'elysia'
import { ActionDeletesuggesterModel } from './model'

export const actionDeletesuggester = new Elysia()
  .get('/#Action=DeleteSuggester', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesuggesterModel.GET_DeleteSuggesterQuery,
    headers: ActionDeletesuggesterModel.GET_DeleteSuggesterHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes a suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DeleteSuggester',
    },
  })
  .post('/#Action=DeleteSuggester', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesuggesterModel.POST_DeleteSuggesterQuery,
    headers: ActionDeletesuggesterModel.POST_DeleteSuggesterHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes a suggester. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html" target="_blank">Getting Search Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DeleteSuggester',
    },
  })
