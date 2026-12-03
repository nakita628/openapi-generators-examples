import { Elysia, t } from 'elysia'
import { ExpressionValueSchema, StandardNameSchema } from '../../components/schemas'
import { ActionDefineexpressionModel } from './model'

export const actionDefineexpression = new Elysia()
  .model({ ExpressionValue: ExpressionValueSchema, StandardName: StandardNameSchema })
  .get('/#Action=DefineExpression', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefineexpressionModel.GET_DefineExpressionQuery,
    headers: ActionDefineexpressionModel.GET_DefineExpressionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures an <code><a>Expression</a></code> for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DefineExpression',
    },
  })
  .post('/#Action=DefineExpression', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefineexpressionModel.POST_DefineExpressionQuery,
    headers: ActionDefineexpressionModel.POST_DefineExpressionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures an <code><a>Expression</a></code> for the search domain. Used to create new expressions and modify existing ones. If the expression exists, the new configuration replaces the old one. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DefineExpression',
    },
  })
