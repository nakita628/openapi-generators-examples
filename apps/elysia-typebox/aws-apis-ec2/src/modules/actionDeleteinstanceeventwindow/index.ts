import { Elysia, t } from 'elysia'
import { ActionDeleteinstanceeventwindowModel } from './model'

export const actionDeleteinstanceeventwindow = new Elysia()
  .get('/#Action=DeleteInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinstanceeventwindowModel.GET_DeleteInstanceEventWindowQuery,
    headers: ActionDeleteinstanceeventwindowModel.GET_DeleteInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DeleteInstanceEventWindow',
    },
  })
  .post('/#Action=DeleteInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteinstanceeventwindowModel.POST_DeleteInstanceEventWindowQuery,
    headers: ActionDeleteinstanceeventwindowModel.POST_DeleteInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DeleteInstanceEventWindow',
    },
  })
