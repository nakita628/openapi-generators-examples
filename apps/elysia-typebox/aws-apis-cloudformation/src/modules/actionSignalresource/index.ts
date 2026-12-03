import { Elysia, t } from 'elysia'
import { ActionSignalresourceModel } from './model'

export const actionSignalresource = new Elysia()
  .get('/#Action=SignalResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSignalresourceModel.GET_SignalResourceQuery,
    headers: ActionSignalresourceModel.GET_SignalResourceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
      operationId: 'GET_SignalResource',
    },
  })
  .post('/#Action=SignalResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSignalresourceModel.POST_SignalResourceQuery,
    headers: ActionSignalresourceModel.POST_SignalResourceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
      operationId: 'POST_SignalResource',
    },
  })
