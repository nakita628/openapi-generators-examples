import { Elysia, t } from 'elysia'
import { ActionListexportsModel } from './model'

export const actionListexports = new Elysia()
  .get('/#Action=ListExports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListexportsModel.GET_ListExportsQuery,
    headers: ActionListexportsModel.GET_ListExportsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"> Fn::ImportValue</a> function.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"> CloudFormation export stack output values</a>.</p>',
      operationId: 'GET_ListExports',
    },
  })
  .post('/#Action=ListExports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListexportsModel.POST_ListExportsQuery,
    headers: ActionListexportsModel.POST_ListExportsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"> Fn::ImportValue</a> function.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"> CloudFormation export stack output values</a>.</p>',
      operationId: 'POST_ListExports',
    },
  })
