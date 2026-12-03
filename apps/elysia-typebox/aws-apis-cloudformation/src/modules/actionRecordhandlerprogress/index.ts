import { Elysia, t } from 'elysia'
import { ActionRecordhandlerprogressModel } from './model'

export const actionRecordhandlerprogress = new Elysia()
  .get('/#Action=RecordHandlerProgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRecordhandlerprogressModel.GET_RecordHandlerProgressQuery,
    headers: ActionRecordhandlerprogressModel.GET_RecordHandlerProgressHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      operationId: 'GET_RecordHandlerProgress',
    },
  })
  .post('/#Action=RecordHandlerProgress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRecordhandlerprogressModel.POST_RecordHandlerProgressQuery,
    headers: ActionRecordhandlerprogressModel.POST_RecordHandlerProgressHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      operationId: 'POST_RecordHandlerProgress',
    },
  })
