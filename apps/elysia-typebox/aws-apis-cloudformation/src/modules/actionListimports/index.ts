import { Elysia, t } from 'elysia'
import { ActionListimportsModel } from './model'

export const actionListimports = new Elysia()
  .get('/#Action=ListImports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListimportsModel.GET_ListImportsQuery,
    headers: ActionListimportsModel.GET_ListImportsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see <a>ListExports</a>.</p> <p>For more information about importing an exported output value, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html">Fn::ImportValue</a> function.</p>',
      operationId: 'GET_ListImports',
    },
  })
  .post('/#Action=ListImports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListimportsModel.POST_ListImportsQuery,
    headers: ActionListimportsModel.POST_ListImportsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see <a>ListExports</a>.</p> <p>For more information about importing an exported output value, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html">Fn::ImportValue</a> function.</p>',
      operationId: 'POST_ListImports',
    },
  })
