import { Elysia, t } from 'elysia'
import { ActionDeleteexpressionModel } from './model'

export const actionDeleteexpression = new Elysia()
  .get('/#Action=DeleteExpression', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteexpressionModel.GET_DeleteExpressionQuery,
    headers: ActionDeleteexpressionModel.GET_DeleteExpressionHeaders,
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
        'Removes an <code><a>Expression</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DeleteExpression',
    },
  })
  .post('/#Action=DeleteExpression', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteexpressionModel.POST_DeleteExpressionQuery,
    headers: ActionDeleteexpressionModel.POST_DeleteExpressionHeaders,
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
        'Removes an <code><a>Expression</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DeleteExpression',
    },
  })
