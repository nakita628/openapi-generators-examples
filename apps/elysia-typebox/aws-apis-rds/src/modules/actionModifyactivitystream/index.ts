import { Elysia, t } from 'elysia'
import { ActionModifyactivitystreamModel } from './model'

export const actionModifyactivitystream = new Elysia()
  .get('/#Action=ModifyActivityStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyactivitystreamModel.GET_ModifyActivityStreamQuery,
    headers: ActionModifyactivitystreamModel.GET_ModifyActivityStreamHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
      operationId: 'GET_ModifyActivityStream',
    },
  })
  .post('/#Action=ModifyActivityStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyactivitystreamModel.POST_ModifyActivityStreamQuery,
    headers: ActionModifyactivitystreamModel.POST_ModifyActivityStreamHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
      operationId: 'POST_ModifyActivityStream',
    },
  })
