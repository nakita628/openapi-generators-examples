import { Elysia, t } from 'elysia'
import { SuggestedEditsModel } from './model'

export const suggestedEdits = new Elysia()
  .get('/suggested-edits', ({ query }) => { throw new Error('Not implemented') }, {
    query: SuggestedEditsModel.getSuggestedEditsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns all the suggested edits in the systems.\n \nThis method returns a list of suggested-edits.\n \nThe sorts accepted by this method operate on the follow fields of the suggested_edit object:\n - creation - creation_date\n - approval - approval_date Does not return unapproved suggested_edits\n - rejection - rejection_date Does not return unrejected suggested_edits\n  creation is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n',
      operationId: 'getSuggestedEdits',
    },
  })
  .get('/suggested-edits/:ids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SuggestedEditsModel.getSuggestedEditsByIdsParams,
    query: SuggestedEditsModel.getSuggestedEditsByIdsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns suggested edits identified in ids.\n \n{ids} can contain up to 100 semicolon delimited ids, to find ids programatically look for suggested_edit_id on suggested_edit objects.\n \nThe sorts accepted by this method operate on the follow fields of the suggested_edit object:\n - creation - creation_date\n - approval - approval_date Does not return unapproved suggested_edits\n - rejection - rejection_date Does not return unrejected suggested_edits\n  creation is the default sort.\n \n It is possible to create moderately complex queries using sort, min, max, fromdate, and todate.\n\n \nThis method returns a list of suggested-edits.\n',
      operationId: 'getSuggestedEditsByIds',
    },
  })
