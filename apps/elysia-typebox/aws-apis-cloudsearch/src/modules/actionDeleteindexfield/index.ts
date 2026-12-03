import { Elysia, t } from 'elysia'
import { ActionDeleteindexfieldModel } from './model'

export const actionDeleteindexfield = new Elysia()
  .get('/#Action=DeleteIndexField', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteindexfieldModel.GET_DeleteIndexFieldQuery,
    headers: ActionDeleteindexfieldModel.GET_DeleteIndexFieldHeaders,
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
        'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DeleteIndexField',
    },
  })
  .post('/#Action=DeleteIndexField', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteindexfieldModel.POST_DeleteIndexFieldQuery,
    headers: ActionDeleteindexfieldModel.POST_DeleteIndexFieldHeaders,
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
        'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DeleteIndexField',
    },
  })
